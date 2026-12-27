"use strict"
///contains:
/// class Messages (squre with controls behind) 
/// class FbMessages (one line of text in front)
/// class Timer 
var currentFbMessage = null;

class Messages {

    plane = BABYLON.Mesh.CreatePlane("plane", 10);
    advancedTexture = BABYLON.GUI.AdvancedDynamicTexture.CreateForMesh(this.plane);
    currentScreen = "init";
    nextButton;///also sent as parameter in new session and called from there
    constructor(messageType = null) {
        this.messageType = messageType;
        this.plane.position.z = -25;
        this.plane.position.y = 2.7;/////2
        this.plane.position.x = 0;
        this.plane.billboardMode = BABYLON.Mesh.BILLBOARDMODE_Y;///without iא its mirror

        this.textField = new BABYLON.GUI.TextBlock("upperText");

        this.advancedTexture.background = 'green'


        this.nextButton = BABYLON.GUI.Button.CreateSimpleButton("but1", phrase("btnContinue"));
        this.nextButton.width = 0.5;
        this.nextButton.height = 0.4;
        this.nextButton.color = "white";
        this.nextButton.fontSize = 50;
        this.nextButton.background = "green";
        this.nextButton.onPointerUpObservable.add(this.screenDone.bind(this));
        this.nextButton.top = "120px";//90
        this.nextButton.left = "10px";
        this.nextButton.height = "70px";
        this.advancedTexture.addControl(this.nextButton);


        this.addColorChooseButtons();

        const initialText = phrase("init");

        let text1 = this.textField;
        text1.text = initialText;//"Hello world";
        text1.color = "white"//"red";
        text1.fontSize = 34;
        text1.top = "-300px";
        text1.height = "660px"
        this.advancedTexture.addControl(text1);
        ///listen to this event and set the nextButton state
        addEventListener("reportClick", this.handleReportClick.bind(this))
        //this.advancedTexture.focusedControl = inputTextArea;///create bug
        //plane.isVisible = true;
        //plane.dispose();
    }

    showColorChooseButtons() {
        this.hideNextButton();
        this.autoColorButton.isVisible = true;
        this.manualColorButton.isVisible = true;
    }

    hideColorChooseButtons() {
        this.autoColorButton.isVisible = false;
        this.manualColorButton.isVisible = false;
    }

    hideNextButton() {
        this.nextButton.isVisible = false;
    }

    showNextButton() {
        this.nextButton.isVisible = true;
    }

    addColorChooseButtons() {
        // Create and hide color choice buttons

        this.autoColorButton = BABYLON.GUI.Button.CreateSimpleButton(
            "autoColorBtn",
            phrase("btnAutoColor")
        );
        this.autoColorButton.width = 0.8;
        this.autoColorButton.height = "70px";
        this.autoColorButton.color = "white";
        this.autoColorButton.fontSize = 44;
        this.autoColorButton.background = "green";
        this.autoColorButton.top = "120px";
        this.autoColorButton.left = "10px";
        this.autoColorButton.onPointerUpObservable.add(this.handleAutoColorClick.bind(this));
        this.advancedTexture.addControl(this.autoColorButton);

        this.manualColorButton = BABYLON.GUI.Button.CreateSimpleButton(
            "manualColorBtn",
            phrase("btnManualColor")
        );
        this.manualColorButton.width = 0.8;
        this.manualColorButton.height = "70px";
        this.manualColorButton.color = "white";
        this.manualColorButton.fontSize = 44;
        this.manualColorButton.background = "green";
        this.manualColorButton.top = "210px";
        this.manualColorButton.left = "10px";
        this.manualColorButton.onPointerUpObservable.add(this.handleManualColorClick.bind(this));
        this.advancedTexture.addControl(this.manualColorButton);

        this.autoColorButton.isVisible = false;
        this.manualColorButton.isVisible = false;
    }

    handleReportClick(e) {
        if (currentSession && currentSession.part == "learning") {
            if (currentSession) {
                console.log(this.currentScreen)
            }

            if (e.detail.action == "point" && e.detail.details == "on-menu" && e.detail.newElement.name == 'b5' && this.currentScreen == "selectBlock") {
                this.nextButton.isEnabled = true;
            }
            if (e.detail.action == "color" && e.detail.details == "red" && this.currentScreen == "colorButtons") { //&& e.detail.details == "red"
                this.nextButton.isEnabled = true;
            }
            if (e.detail.action == "flip" && e.detail.details == "Y" && this.currentScreen == "rotateButtons") {
                this.nextButton.isEnabled = true;
            }
            if (e.detail.action == "point" && e.detail.details == "on-model" && this.currentScreen == "modelScreen" && e.detail.newElement.metadata.modelTitle == "M1") {
                this.nextButton.isEnabled = true;
            }
            if (e.detail.action == "connect") {
                this.nextButton.isEnabled = true;
            }


        }
    }
    ///switch screens by currentScreen. convention:
    /// use function show<CurrentScreen> to show the new screen
    /// use function done<CurrentScreen> if the screen need dispose objects or implemnt user data
    screenDone() {
        switch (this.currentScreen) {
            case "init":
                //this.showPic();/////
                this.showEditID();
                break;
            case "editID":
                let id = this.doneEditID();
                if (id == "record") {
                    this.showModel2record();
                } else {
                    if (id == "takePics") {
                        this.showModel2takePics();
                        //currentSession.initSession();
                    } else {
                        this.showEditGroup();
                    }
                }
                break;
            case "model2record":
                this.doneModel2record();
                break;
            case "model2takePics":
                this.doneModel2takePics();
                break;
            case "editGroup":
                let group = this.doneEditGroup();
                this.showSelectBlock()
                break;
            case "selectBlock":
                this.showColorButtons();
                break;
            case "colorButtons":
                this.showRotateButtons();
                break;
            //this.showConnect();
            case "rotateButtons":
                //////currentSession.initSession();
                currentModel = createModel("car", "M1", 5, 0, -5);//////
                this.showModelScreen();
                break;
            case "modelScreen":
                //this.showGroupIstructions();
                this.showTrainingScreen();
                break;
            case "trainingScreen":
                //this.showGroupIstructions();
                disposeModels();
                currentSession.initSession();
                this.showConnect();
                this.currentScreen = "end";
                break;
            case "part2_1":
                this.showPart2_2()
                break;
            case "part2_2":
                currentSession.initPart2();//////////////
                ////////////////let buyTime = this.donePart2();///donePart2 will send user answer to database but 
                ///we don't know yet the answer (session will triger it later) so we dont call any screen
                ////was currentSession.initExamA();
                //////////////////this.nextButton.isEnabled = true;///false;  true: we want to allow retry 
                this.hideNextButton();
                break;
            case "startPart2":
                currentSession.initPart2();
                this.nextButton.isEnabled = false;
                break;
            case "examA":
                //this.showConnect();
                currentSession.initExamA();
                this.nextButton.isEnabled = false;
                break;
            case "examB":
                //this.showConnect();
                currentSession.initExamB();
                this.nextButton.isEnabled = false;
                break;
            default:
                console.log("default: " + this.currentScreen);
                break;
        }
    }

    showPic() {
        console.log("in showPic");
        this.textField.text = "foo";
        let image = new BABYLON.GUI.Image("but");
        image.source = "textures/pink_py.png";
        ////image.heightInPixels = 1000;
        //image.widthInPixels = 1000; 
        //image.top = "20px";   
        this.advancedTexture.addControl(image);
        console.log("image.top: " + image.top)
    }

    showEditID() {
        this.currentScreen = "editID";
        this.textField.text = phrase("editID");

        this.nextButton.isEnabled = false;

        let experimentIdField = this.addIdField("experimentId", phrase("experimentIdLabel"), "170px");
        let userIdField = this.addIdField("id", phrase("participantIdLabel"), "-170px");
        ///both IDs are mandatory. only the authoring modes (record, takePics) need no experiment ID
        const updateNextButton = () => {
            let id = userIdField.text.trim();
            let isAuthoring = id == "record" || id == "takePics";
            this.nextButton.isEnabled = id !== "" && (isAuthoring || experimentIdField.text.trim() !== "");
        };
        experimentIdField.onTextChangedObservable.add(updateNextButton);
        userIdField.onTextChangedObservable.add(updateNextButton);

        const keyboard = new BABYLON.GUI.VirtualKeyboard("vkb");
        keyboard.addKeysRow(["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "\u2190"]);
        ///one keyboard for both fields: it types into the field that was clicked last
        keyboard.connect(experimentIdField);
        keyboard.connect(userIdField);
        keyboard.top = "-10px";
        keyboard.scaleY = 2;
        keyboard.scaleX = 2;
        //keyboard.left = "10px";
        this.advancedTexture.addControl(keyboard);
    }

    ///input field with a label above it, for showEditID
    addIdField(name, labelText, left) {
        let label = new BABYLON.GUI.TextBlock(name + "Label", labelText);
        label.color = "white";
        label.fontSize = 34;
        label.top = "-185px";
        label.left = left;
        label.height = "50px";
        label.width = "320px";
        this.advancedTexture.addControl(label);

        let inputField = new BABYLON.GUI.InputText(name, "");
        inputField.color = "white";
        inputField.fontSize = 48;
        inputField.top = "-120px";
        inputField.left = left;
        inputField.height = "70px";
        inputField.width = "200px";
        this.advancedTexture.addControl(inputField);
        return inputField;
    }

    doneEditID() {
        let theId = this.advancedTexture.getControlByName("id").text.trim();
        let experimentId = this.advancedTexture.getControlByName("experimentId").text.trim();
        for (const name of ["id", "idLabel", "experimentId", "experimentIdLabel", "vkb"]) {
            let control = this.advancedTexture.getControlByName(name);
            this.advancedTexture.removeControl(control);
            control.dispose();
        }
        if (theId == "record") {
            ///no session. will continue in showModel2record when we will return "record"
        }
        else {
            currentSession = new Session(theId, experimentId);
        }
        return theId;
    }
    /////RECORD MODE without session
    showModel2record() {
        this.currentScreen = "model2record";
        near = createNearMenu("record");
        /////near.isVisible = true;

        this.textField.text = phrase("modelName");

        let inputTextArea = new BABYLON.GUI.InputText('id', "");
        inputTextArea.height = "40px";
        inputTextArea.color = "white";
        inputTextArea.fontSize = 48;
        inputTextArea.top = "-120px";
        inputTextArea.height = "70px";
        inputTextArea.width = "200px";
        this.advancedTexture.addControl(inputTextArea);

        const keyboard = new BABYLON.GUI.VirtualKeyboard("vkb");
        keyboard.addKeysRow(["man", "car", "dog", "chair", "\u2190"]);
        keyboard.connect(inputTextArea);
        keyboard.top = "-10px";
        keyboard.scaleY = 2;
        keyboard.scaleX = 2;
        //keyboard.left = "10px";
        this.advancedTexture.addControl(keyboard);

    }

    doneModel2record() {
        this.currentScreen = "end";
        let idInputfield = this.advancedTexture.getControlByName("id");
        let theId = idInputfield.text;
        currentModel = createModel(theId, phrase("forRecord"), -5, 0, -5);
        this.advancedTexture.removeControl(idInputfield);
        idInputfield.dispose();
        let idKeyboard = this.advancedTexture.getControlByName("vkb");
        this.advancedTexture.removeControl(idKeyboard);
        idKeyboard.dispose();
        return theId;
    }
    /////END RECORD MODE without session

    showModel2takePics() {
        this.currentScreen = "model2takePics";
        near = createNearMenu("takePics");///for now create regular no record menu
        /////near.isVisible = true;

        this.textField.text = phrase("modelName");

        let inputTextArea = new BABYLON.GUI.InputText('id', "");
        inputTextArea.height = "40px";
        inputTextArea.color = "white";
        inputTextArea.fontSize = 48;
        inputTextArea.top = "-120px";
        inputTextArea.height = "70px";
        inputTextArea.width = "200px";
        this.advancedTexture.addControl(inputTextArea);

        const keyboard = new BABYLON.GUI.VirtualKeyboard("vkb");
        keyboard.addKeysRow(["man", "car", "dog", "chair", "\u2190"]);
        keyboard.connect(inputTextArea);
        keyboard.top = "-10px";
        keyboard.scaleY = 2;
        keyboard.scaleX = 2;
        //keyboard.left = "10px";
        this.advancedTexture.addControl(keyboard);

    }

    doneModel2takePics() {
        this.currentScreen = "end";
        let idInputfield = this.advancedTexture.getControlByName("id");
        let theId = idInputfield.text;

        currentModel = createModel(theId, " ", -5, 0, 0);//-3
        rebuild4pics();
        currentModel.metadata.labelObj.hide();
        this.advancedTexture.removeControl(idInputfield);
        idInputfield.dispose();
        let idKeyboard = this.advancedTexture.getControlByName("vkb");
        this.advancedTexture.removeControl(idKeyboard);
        idKeyboard.dispose();
        return theId;
    }
    /////END TAKEPICS MODE without session
    showEditGroup() {
        ///every one use group B now

        currentSession.group = "B";
        this.showSelectBlock()
    }
    /*
        doneEditGroup() {
            let idInputfield = this.advancedTexture.getControlByName("group");
            let theGroup = idInputfield.text;
            currentSession.group = theGroup;
            this.clearEditGroupScreen()
            return theGroup;
        }
    
        clearEditGroupScreen() {
            this.textField.text = "ממתין מחדש לבן הזוג";///needed for return with 9
            let idInputfield = this.advancedTexture.getControlByName("group");
            this.advancedTexture.removeControl(idInputfield);
            idInputfield.dispose();
            let idKeyboard = this.advancedTexture.getControlByName("vkb");
            this.advancedTexture.removeControl(idKeyboard);
            idKeyboard.dispose();
        }
    */
    showSelectBlock() {
        this.currentScreen = "selectBlock";
        this.textField.text = phrase("selectBlock");
        if (enforceTraining) {
            this.nextButton.isEnabled = false;//////to allow only after clicking
        }

    }

    showColorButtons() {
        this.currentScreen = "colorButtons";
        near = createNearMenu("no record"); //was ////N1/5 for screenshots
        //near = {}; ////N1/5 (=without comment)
        /////near.isVisible = true;
        //    this.textField.text = "מעל האבנים מופיע עכשיו מאחוריך פאנל כחול עם כפתורים" + "\n" + " ניתן לגרור אותו לכל מקום במסך" + "\n" + "" + "\n" + "הכפתורים יפעלו על האבן שנבחרה:" + "\n" + "" + "\n" + " [ red ] כפתורים לבחירת צבע לדוגמא " + "\n" + "  אבן שוכבת אופקית [ / ]" + "\n" + "אבן עומדת [ | ]" + "\n" + "אבן שוכבת אנכית [ -- ] "
        this.textField.text = phrase("colorButtons");
        if (enforceTraining) {
            this.nextButton.isEnabled = false;
        }
    }

    showRotateButtons() {
        this.currentScreen = "rotateButtons";
        this.textField.text = phrase("rotateButtons");
        //    this.textField.text = "מעל האבנים מופיע עכשיו מאחוריך פאנל כחול עם כפתורים" + "\n" + " ניתן לגרור אותו לכל מקום במסך" + "\n" + "" + "\n" + "הכפתורים יפעלו על האבן שנבחרה:" + "\n" + "" + "\n" + " [ red ] כפתורים לבחירת צבע לדוגמא " + "\n" + "  אבן שוכבת אופקית [ / ]" + "\n" + "אבן עומדת [ | ]" + "\n" + "אבן שוכבת אנכית [ -- ] "
        if (enforceTraining) {
            this.nextButton.isEnabled = false;
        }
    }

    showModelScreen() {
        this.currentScreen = "modelScreen";
        if (enforceTraining) {
            this.nextButton.isEnabled = false;
        }
        /////
        this.textField.text = phrase("modelScreen");
        /*
        switch (currentSession.group) {
            case "A":
                this.textField.text = "מאחורי אבני הבניין ישנם שני בסיסים נוספים." + "\n"
                 + "נא בחר/י את המודל" + "\n" +
                 " M1" + "\n" +
                " על ידי לחיצה על הבליטה והפיכתה לצבע צהוב" + "\n" +
                 "לאחר מכן לחצ/י המשך";
                break;
            case "B":
                this.textField.text = "מימינך ומשמאלך בסיסים לשני מודלים" + "\n" + "שני מודלים נוספים יוצגו לפניך בהמשך" + "\n" + "בחר/י את המודל" + "\n" + "M1" + "\n" + "על ידי לחיצה (הקלקה) על הבליטה שבו" + "\n" + " כך שהיא תיצבע בצבע צהוב" + "\n" + "לאחר מכן לחצ/י המשך";
                break;
            case "C":
                this.textField.text = "משמאלך בסיס למודל" + "\n" + "שלושה מודלים נוספים יוצגו לפניך בהמשך" + "\n" + "" + "\n" + "בחר/י את המודל" + "\n" + " M1 " + "\n" + "על ידי לחיצה (הקלקה) על הבליטה שבו" + "\n" + " כך שהיא תיצבע בצבע צהוב" + "\n" + "" + "\n" + "לאחר מכן לחצ/י המשך";
                break;
            default:
                break;
        }
        */
    }

    showTrainingScreen() {
        if (enforceTraining) {
            this.nextButton.isEnabled = false;
        }
        this.currentScreen = "trainingScreen";
        this.textField.text = phrase("trainingScreen");
    }
    showConnect() {
        this.currentScreen = "connect";
        switch (currentSession.group) {
            case "A":
                this.textField.text = phrase("groupAConnect");
                break;
            case "B":
                console.log("in showConnect B, part: " + currentSession.part);
                if (currentSession.startAutoColor == "Allowed to choose") {
                    this.hideNextButton();///initSession will show the choose buttons when the models are ready
                    this.textField.text = phrase("part1AutoColor");
                } else {
                    this.textField.text = phrase("part1ManualColor");
                    this.hideNextButton();
                }
                /*
                this.textField.text = "מימינך ומשמאלך בסיסים לשני מודלים" + "\n" +
                    "שני מודלים נוספים יוצגו לפניך בהמשך" + "\n" +
                    msgBuySell + "\n\n" +
                    "רק לאחר קבלת הוראה מהמנחה ניתן " + "\n" +
                    "להתחיל לבנות את המודלים בהתאם" + "\n" +
                    "להסברים שיופיעו מעל אבני הבניין. בהצלחה";
                */
                break;

            case "C":
                this.textField.text = phrase("groupCConnect");
                break;
            default:
                break;
        }
        if (enforceTraining) {
            this.nextButton.isEnabled = false;
        }
        currentSession.part = "training"
    }

    showPart2_1() {
        this.currentScreen = "part2_1";
        let timeToShow = Math.floor((currentSession.timer.currTime - currentSession.timer.firstTime) / 1000);
        //console.log("currentSession.timer.firstTime: " + currentSession.timer.firstTime);
        console.log("showPart2_1 currentSession.currAutoColor: " + currentSession.currAutoColor);
        let timeOfpart1 = currentSession.timer.secToTimeString(timeToShow);///was wrong: currTime
        if (currentSession.currAutoColor == "NO") { ///קונה
            const firstLine = phrase("part1Time", { time: timeOfpart1 })
            ///trim the empty lines around the text, otherwise the text is too high and the first line (the time) is cut
            const initialText = "\n\n\n" + firstLine + "\n\n" + phrase("part2AfterManual_1").trim()
            this.textField.text = initialText///to take it out we need declare initialText before as variable
        } else {/// מוכר
            const firstLine = phrase("part1Time", { time: timeOfpart1 })
            const initialText = "\n\n\n" + firstLine + "\n\n" + phrase("part2AfterAuto_1").trim()
            this.textField.text = initialText
        }

        this.showNextButton();

        this.nextButton.isEnabled = true;
        /*
                let inputTextArea = new BABYLON.GUI.InputText('time4Buy', "");
                inputTextArea.height = "40px";
                inputTextArea.color = "white";
                inputTextArea.fontSize = 48;
                inputTextArea.top = "-120px";
                inputTextArea.height = "70px";
                inputTextArea.width = "200px";
                inputTextArea.onTextChangedObservable.add(() => this.nextButton.isEnabled = true);
                this.advancedTexture.addControl(inputTextArea);
        
                const keyboard = new BABYLON.GUI.VirtualKeyboard("vkb");
                keyboard.addKeysRow(["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "\u2190"]);
                keyboard.connect(inputTextArea);
                keyboard.top = "-10px";
                keyboard.scaleY = 2;
                keyboard.scaleX = 2;
                //keyboard.left = "10px";
                this.advancedTexture.addControl(keyboard);
        */
    }

    showPart2_2() {
        this.currentScreen = "part2_2";
        console.log("showPart2_2 currentSession.currAutoColor: " + currentSession.currAutoColor);
        if (currentSession.currAutoColor == "NO") {///קונה
            const initialText = phrase("part2AfterManual_2")
            this.textField.text = initialText;///to take it out we need declare initialText before as variable
        } else {///מוכר
            const initialText = phrase("part2AfterAuto_2")
            this.textField.text = initialText;
        }


        this.showNextButton();///to init part 2
        this.showColorChooseButtons();

        this.nextButton.isEnabled = true;
        /*
                let inputTextArea = new BABYLON.GUI.InputText('time4Buy', "");
                inputTextArea.height = "40px";
                inputTextArea.color = "white";
                inputTextArea.fontSize = 48;
                inputTextArea.top = "-120px";
                inputTextArea.height = "70px";
                inputTextArea.width = "200px";
                inputTextArea.onTextChangedObservable.add(() => this.nextButton.isEnabled = true);
                this.advancedTexture.addControl(inputTextArea);
        
                const keyboard = new BABYLON.GUI.VirtualKeyboard("vkb");
                keyboard.addKeysRow(["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "\u2190"]);
                keyboard.connect(inputTextArea);
                keyboard.top = "-10px";
                keyboard.scaleY = 2;
                keyboard.scaleX = 2;
                //keyboard.left = "10px";
                this.advancedTexture.addControl(keyboard);
        */
    }
    donePart2() {
        this.textField.text = phrase("waitForPartner"); ///will be ovrighten by server if needed
        let buyInputfield = this.advancedTexture.getControlByName("time4Buy");
        let buyTime = buyInputfield.text;
        console.log("part2 buyTime: " + buyTime);
        ////was curentSession = new ASession(id)...
        ///TODO: call curentSession to add answer (buyTime) to database 
        ///      curentSession will call the next stage when it will get trigger from database
        //////////////////////////currentSession.updateBuySellTime(buyTime);///comment in 12_9_25
        /* moved to showStartPart2
        this.advancedTexture.removeControl(buyInputfield);
        buyInputfield.dispose();
        let buyKeyboard = this.advancedTexture.getControlByName("vkb");
        this.advancedTexture.removeControl(buyKeyboard);
        buyKeyboard.dispose();
        */
        return buyTime;
    }



    showStartPart2(isDealdone, mySecondsOffered, pairSecondsOffered) { ///called when server  send "continue"
        let buyInputfield = this.advancedTexture.getControlByName("time4Buy");
        if (buyInputfield) {
            this.advancedTexture.removeControl(buyInputfield);
            buyInputfield.dispose();
        }
        let buyKeyboard = this.advancedTexture.getControlByName("vkb");
        if (buyKeyboard) {
            this.advancedTexture.removeControl(buyKeyboard);
            buyKeyboard.dispose();
        }
        buyKeyboard.dispose();


        console.log("in showStartPart2. isDealdone= " + isDealdone + " startAutoColor: " + currentSession.startAutoColor);
        let theMessage;
        let timeAdded = Math.min(mySecondsOffered, pairSecondsOffered);
        console.log("mySecondsOffered: " + mySecondsOffered + "pairSecondsOffered: " + pairSecondsOffered + "timeAdded: " + timeAdded);
        if (isDealdone) {///מחליפים
            if (currentSession.startAutoColor == "Allowed to choose") {///היה מוכר
                theMessage = phrase("dealDoneSeller", { timeAdded: timeAdded });
                currentSession.currAutoColor = "NO";
            } else { ///היה קונה
                theMessage = phrase("dealDoneBuyer", { timeAdded: timeAdded });
                currentSession.currAutoColor = "YES";
            }
        } else {///לא מחליפים
            theMessage = phrase("noDeal");
        }
        this.textField.text = theMessage;
        this.nextButton.isEnabled = true;
        this.currentScreen = "startPart2";
    }

    showExamA() {
        this.nextButton.isEnabled = true;
        this.currentScreen = "examA";
        this.textField.text = phrase("examA");
    }

    showExamB() {
        this.nextButton.isEnabled = true;
        this.currentScreen = "examB";
        this.textField.text = phrase("examB");
    }

    showLastScreen() {
        //this.currentScreen.
        this.currentScreen = "lastScreen";
        this.textField.text = phrase("lastScreen");
        this.nextButton.isEnabled = false;
        currentSession.endSession();
    }

    hide() {
        this.plane.isVisible = false;
    }

    handleAutoColorClick() {
        currentSession.currAutoColor = "YES";
        colorButtonsIsVisible(false);

        // get current model name and step
        let mName = currentModel.metadata.modelName;
        let nextStep = currentModel.metadata.numOfBlocks + 1;

        const nexstDataLine = currentSession.trainingModelData
            .filter(el => (el.step == nextStep) && (el.modelName == mName))[0];

        if (nexstDataLine) {
            let menuBlock = elementsMenu.getChildMeshes(false, node => node.name == nexstDataLine.type)[0];
            let newColor = colorName2Vector(nexstDataLine.color);
            menuBlock.material.diffuseColor = newColor;
        }

        this.hideColorChooseButtons();
        console.log("in handleAutoColorClick part: " + currentSession.part);
        console.log("cuurentScreen: " + this.currentScreen);
        if (this.currentScreen == "part2_2") {
            console.log("in handleAutoColorClick part: " + currentSession.part);
            console.log("cuurentScreen: " + this.currentScreen);
            this.textField.text = phrase("continueAndBuild");
            this.showNextButton();
            const initialData = {
                action: 'autoColorClick',
                userId: currentSession.userId,
                startAutoColor: currentSession.startAutoColor,
                secondColorState: "auto"
            };
            postDataFuncURL(coupleURL, initialData);
        } else {
            const initialData = {
                action: 'autoColorClick',
                userId: currentSession.userId,
                startAutoColor: currentSession.startAutoColor,
                firstColorState: "auto"
            };
            console.log(" initialData: " + initialData);
            console.log(" coupleURL: " + coupleURL);
            postDataFuncURL(coupleURL, initialData);
            this.textField.text = phrase("startBuilding");
            currentSession.colorChosen();
        }
    }

    handleManualColorClick() {
        //console.log("in handleManualColorClick part: " + currentSession.part);
        currentSession.currAutoColor = "NO";
        colorButtonsIsVisible(true)
        this.hideColorChooseButtons();

        if (this.currentScreen == "part2_2") {
            console.log("in handleAutoColorClick part: " + currentSession.part);
            console.log("cuurentScreen: " + this.currentScreen);
            const initialData = {
                action: 'autoColorClick',
                userId: currentSession.userId,
                startAutoColor: currentSession.startAutoColor,
                secondColorState: "manual"
            };
            /// replaced WebSocket send with REST call
            postDataFuncURL(coupleURL, initialData);

            this.textField.text = phrase("continueAndBuild");
            this.showNextButton();
        } else {
            const initialData = {
                action: 'autoColorClick',
                userId: currentSession.userId,
                startAutoColor: currentSession.startAutoColor,
                firstColorState: "manual"
            };
            /// replaced WebSocket send with REST call
            postDataFuncURL(coupleURL, initialData);

            this.textField.text = phrase("startBuilding");
            currentSession.colorChosen();
        }
    }


}

class FbMessages {
    dynamicTexture;
    mat;
    plane;
    picPLane;
    advancedTexture4Pic = null;
    image;
    constructor(text, x = 0, y = 2.5, z = 2, pic = null) {
        ///Set font
        var font_size = 24;
        var font = "bold " + font_size + "px Arial";

        ///Set height for plane
        var planeHeight = 0.5;

        ///Set height for dynamic texture
        var DTHeight = 1.5 * font_size; //or set as wished

        ///Calcultae ratio
        var ratio = planeHeight / DTHeight;

        ///Use a temporay dynamic texture to calculate the length of the text on the dynamic texture canvas
        var temp = new BABYLON.DynamicTexture("DynamicTexture", 64, scene);
        var tmpctx = temp.getContext();
        tmpctx.font = font;
        var DTWidth = tmpctx.measureText(text).width + 8;
        temp.dispose();
        ///Calculate width the plane has to be 
        var planeWidth = DTWidth * ratio;

        ///Create dynamic texture and write the text
        this.dynamicTexture = new BABYLON.DynamicTexture("DynamicTexture", { width: DTWidth, height: DTHeight }, scene, false);
        this.mat = new BABYLON.StandardMaterial("mat", scene);
        this.mat.diffuseTexture = this.dynamicTexture;
        this.dynamicTexture.drawText(text, null, null, font, "#000000", "#ffffff", true);

        ///Create plane and set dynamic texture as material
        this.plane = BABYLON.MeshBuilder.CreatePlane("plane", { width: planeWidth, height: planeHeight }, scene);
        this.plane.material = this.mat;
        this.plane.position.y = y;
        this.plane.position.z = z;
        this.plane.position.x = x;
        this.plane.billboardMode = BABYLON.Mesh.BILLBOARDMODE_Y;

        ///create plane for pic instructions
        if (pic) {
            let picHeight = 1.5;
            let picWidth = 1.5;
            this.picPLane = BABYLON.MeshBuilder.CreatePlane("plane", { width: picWidth, height: picHeight }, scene);
            this.picPLane.material = this.mat;
            this.picPLane.position.y = y + picHeight / 2 + planeHeight / 2;
            this.picPLane.position.z = z;
            this.picPLane.position.x = x;
            this.picPLane.billboardMode = BABYLON.Mesh.BILLBOARDMODE_Y;
            this.advancedTexture4Pic = BABYLON.GUI.AdvancedDynamicTexture.CreateForMesh(this.picPLane);

            this.image = new BABYLON.GUI.Image("but");
            this.image.source = pic;//"textures/pink_py.png";
            this.advancedTexture4Pic.addControl(this.image);

            this.advancedTexture4Pic.background = 'green';
        }
    }

    setY(newY) {
        this.plane.position.y = newY;
    }

    hide() {
        this.plane.isVisible = false;
    }
    show() {
        this.plane.isVisible = true;
    }
    dispose() {
        this.dynamicTexture.dispose();
        this.mat.dispose();
        this.plane.dispose();
        if (this.picPLane) {
            this.picPLane.dispose();
        }
        if (this.advancedTexture4Pic) {
            this.advancedTexture4Pic.dispose();
        }

    }
}

class Timer {
    dynamicTexture;
    textureSize;
    mat;
    plane;
    currTime = 0;
    constructor(x = 1.5, y = 3.5, z = 2) {
        const text = '00:00 ';
        ///Set font
        var font_size = 24;
        this.font = "bold " + font_size + "px Arial";

        ///Set height for plane
        var planeHeight = 0.5;

        ///Set height for dynamic texture
        var DTHeight = 1.5 * font_size; //or set as wished

        ///Calcultae ratio
        var ratio = planeHeight / DTHeight;

        ///Use a temporay dynamic texture to calculate the length of the text on the dynamic texture canvas
        var temp = new BABYLON.DynamicTexture("DynamicTexture", 64, scene);
        var tmpctx = temp.getContext();
        tmpctx.font = this.font;
        var DTWidth = tmpctx.measureText(text).width + 8;
        temp.dispose();
        ///Calculate width the plane has to be 
        var planeWidth = DTWidth * ratio;

        ///Create dynamic texture and write the text
        this.dynamicTexture = new BABYLON.DynamicTexture("DynamicTexture", { width: DTWidth, height: DTHeight }, scene, false);
        this.mat = new BABYLON.StandardMaterial("mat", scene);
        this.mat.diffuseTexture = this.dynamicTexture;
        this.dynamicTexture.drawText(text, null, null, this.font, "#000000", "#ffffff", true);

        ///Create plane and set dynamic texture as material
        this.plane = BABYLON.MeshBuilder.CreatePlane("plane", { width: planeWidth, height: planeHeight }, scene);
        this.plane.material = this.mat;
        this.plane.position.y = y;
        this.plane.position.z = z;
        this.plane.position.x = x;
        this.plane.billboardMode = BABYLON.Mesh.BILLBOARDMODE_Y;
        this.textureSize = this.dynamicTexture.getSize();
        this.hide();
    }

    startTimer() {
        this.firstTime = new Date();
        this.lastTime = this.firstTime;
        this.timerInterval = setInterval(this.updateTimeGap.bind(this), 1000);
        this.show();
    }

    stopTimer() {
        clearInterval(this.timerInterval);
    }

    ///interval run in differend speed on different devices so we need to calculate the time gap
    updateTimeGap() {
        this.currTime = new Date();
        this.currGap = Math.floor((this.currTime - this.lastTime) / 1000);
        if (this.currGap > 0) {
            let timeToShow = Math.floor((this.currTime - this.firstTime) / 1000);
            this.lastTime = this.currTime;
            //this.currGap = this
            let newText = this.secToTimeString(timeToShow);
            const ctx = this.dynamicTexture.getContext();
            ctx.clearRect(0, 0, this.textureSize.width, this.textureSize.height);
            this.dynamicTexture.drawText(newText, null, null, this.font, "#000000", "#ffffff", true);
            this.dynamicTexture.update();
        }
    }

    secToTimeString(sec) {
        const minutes = Math.floor(sec / 60);
        const remainingSeconds = sec % 60;
        return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    }
    setY(newY) {
        this.plane.position.y = newY;
    }

    hide() {
        this.plane.isVisible = false;
    }
    show() {
        this.plane.isVisible = true;
    }
    dispose() {
        this.dynamicTexture.dispose();
        this.mat.dispose();
        this.plane.dispose();

    }
}
