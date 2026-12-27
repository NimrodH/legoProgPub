# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A WebXR (VR headset) research experiment built with Babylon.js. A participant follows picture instructions to assemble four LEGO-like models, while every click and the time per part are recorded in AWS. In-world texts are in Hebrew (default), English or German, chosen by the `lang` URL parameter (`/?lang=English`).

## Running and deploying

There is no build, package manager, linter or test suite. Babylon and its plugins load from the Babylon CDN, pinned to 9.38.1 in `index.html`; change the version in all those script tags together.

- Run locally: `python -m http.server 8000`, then open http://localhost:8000 (also the `lego` entry in `.claude/launch.json`).
- Syntax check: `node --check lego1.js` (same for `phrases.js`, `students.js`, `messages.js`).
- Deploy: GitHub Pages serves the root of `master` at https://nimrodh.github.io/legoProgPub/, so **a push to `master` goes live to participants**. There is no `main` or `develop` branch.

**There is no test backend.** A local run uses the same AWS endpoints as production (`tableURL`, `coupleURL`, `usersURL` in `lego1.js`). Loading the page writes nothing, but going through the training screens to the end starts a session and writes real records.

- `initUser` overwrites the whole participant record, so reusing a participant's ID erases their stored times and choices.
- `Session.userId` is the database ID: `experimentId_participantId`, both mandatory on the ID screen (older records may have the participant ID alone). Use `Session.participantId` (the ID as typed) for even/odd and the test IDs.
- For test runs use participant ID `666` (even) or `667` (odd): `enforceTraining` is turned off and the build has 6 stages instead of 44. These still write to the database.
- Typing the ID `record` or `takePics` opens an authoring mode without the experiment (no experiment ID needed). The on-screen ID keyboard has digits only, so these need a physical keyboard. In `record` mode, Save writes to the model table that drives the experiment. **Save is blocked in AWS** and fails without a message in the app: see "Protection" in `server_backup/README.md` to open it, and block it again afterwards.

## Architecture

Plain scripts sharing one global scope, loaded in order: `phrases.js`, `lego1.js`, `students.js`, `messages.js`, then the inline script in `index.html`. They depend on each other's globals (`scene`, `currentSession`, `currentModel`, `near`, `messageBox`, `elementsMenu`), some of which are declared in the inline script.

- `phrases.js`: every text the participant sees, in all languages. Use `phrase("name", { step: 3 })`; don't write UI text in the other files. Names saved in the database or used as button names (`red`, `connect`) are not translated.
- `index.html`: scene, camera, XR setup, and the HTTP helpers (`getData`, `postData`, `postDataFuncURL`).
- `lego1.js`: blocks and models: selecting connection points, connect/delete, colors, rotation, worlds (skyboxes), record and rebuild.
- `students.js`: `Session`, the experiment logic: stage order, checking each step, timing and reporting.
- `messages.js`: `Messages` (the green instruction board and its screen flow), `FbMessages` (floating one-line prompt with the step picture), `Timer`.

### Experiment flow

`Messages.screenDone()` is a state machine on `currentScreen`: init → editID → selectBlock → colorButtons → rotateButtons → modelScreen → trainingScreen → `Session.initSession()` → part 1 → part2_1 → part2_2 → `Session.initPart2()` → part 2 → lastScreen.

- `modelInConnectedStage` lists which model (M1–M4) each stage belongs to; `connectedStage` is the index into it and advances only on a correct connection. Part 1 ends at half the array's length, so the array must have an even length.
- `Session.part` goes `learning` → `training` (part 1) → `examB` (part 2). The names are historical; `examA` is not reached in the current flow.
- `initPart2()` calls `reportConnect()` with no argument, relying on `endPart1` being true to resume with the next stage.
- Even IDs may choose automatic colors for part 1 (`startAutoColor` = "Allowed to choose"); odd IDs must color manually ("Forced to manual"). Both may choose for part 2. `currAutoColor` (`"YES"`/`"NO"`) is the current state. The time penalty for automatic colors appears only in the instruction text; it is not added to the recorded times.
- Every participant is put in group `B` (`showEditGroup`): M1/M2 in world W1, M3/M4 in W2. Groups A, C, D, E are older variants.

### Models and steps

- A model is a one-stud block (`blockNum` 0) with the added blocks as its children. State lives in `mesh.metadata`: `modelName` (`car`, `chair`, `dog`, `man`; used in the database and picture names) versus `modelTitle` (`M1`–`M4`; the label, used in stage arrays).
- The correct build comes from the database through `loadModelData()`, not from the code. `reportConnect()` compares color, rotation, both connection points, block type, destination block and model against that step's row.
- Each step's picture is `textures/<modelName><step>.JPG`. The uppercase extension matters: GitHub Pages is case-sensitive, Windows is not.
- After a wrong connection only the delete button is offered, and after a correct one only connect; deleting a correct block would count its stage twice.

### Gotchas

- Colors are compared by object reference (`colorVector2Name`). Always assign the shared constants through `colorName2Vector()`; an equal but new `Color3` or a clone breaks the lookup.
- Babylon rewrites `mesh.rotation` in place in `setParent`, and since 9.38.0 may express the same orientation with different Euler values. Read rotations only through `rotationVector2Name()` (compares orientations) and assign them only through `rotationName2Vector()` (returns a copy).
- Rotation names differ from button names: `flipX` sets `rotationY`, `flipY` sets `rotationZ`, `flipZ` sets `rotationX`. The database stores the rotation constant's name; the click log stores the button's.
- User actions travel as a `reportClick` window event, handled by both `Messages` (enabling the Next button in training) and `Session` (logging). Logging is off until `initSession()` sets `allowReport`.
- `<<` and `>>` inside Hebrew text are displayed mirrored, so the Hebrew phrases have them reversed compared to English and German (on the buttons, add is `< <` and delete is `> >`).
- Board lines are not wrapped: about 55 characters fit in a line.
- Hebrew board texts are laid out by hand with line breaks and leading punctuation to look right in Babylon's GUI. Check changes in the rendered scene, not in the editor.

## Backend (`server_backup/`)

Copies of the AWS Lambda functions this app uses (us-east-1), as they ran in AWS on 2026-12-24, with the table structures and API mapping templates (see `server_backup/README.md`). Nothing here deploys them; editing a file does not change the live function. After a change in AWS, update the copy.

- `lambdas/initUser.py`: matches the calls to `coupleURL` (a Lambda function URL). `initUser` replaces the record; any other action updates the fields it is sent. Key: `ID` + `startAutoColor`, so both must be sent every time.
- `lambdas/lego_api2db.js` (GET) and `lambdas/lego_recordModel.js` (POST, blocked in AWS): `/model`, table `lego_recordModel`. The API also has request limits: see "Protection" in `server_backup/README.md`.
- `lambdas/lego_users_data.js`: the click log, table `lego_users`. The client sends `user` as ID and part joined together (e.g. `830training`, or `11_830training` with experiment ID 11).
- The Lambdas of the earlier WebSocket version, where paired participants traded time, are not copied here: they are in the `legoBuyCellCollor` repo, which still uses them. The client no longer uses WebSockets. `updateBuySellTime`, `donePart2` and `showStartPart2` are leftovers of the same feature.
