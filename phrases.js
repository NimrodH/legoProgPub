"use strict"
///all the texts that the participant sees, in every supported language.
///choose the language by URL parameter, e.g. /?lang=English. the default is Hebrew
///
/// - use: phrase("name") or phrase("name", { step: 3 }) to fill {step} in the text
/// - array = text with several lines, an item for each line. the lines are not wrapped automatically,
///   so keep them short enough for the green board (and check them in the rendered scene)
/// - Babylon draws every line left-to-right, so:
///   * the Hebrew board texts have their punctuation and spaces placed by hand to look right
///   * one-line Hebrew texts that mix in English (M1) are wrapped with \u202B...\u202C (right-to-left)
///   * [<<] inside Hebrew is displayed as [>>] and vice versa. on the buttons: add is < < , delete is > >
/// - names that are saved in the database or used in the code (red, connect, M1, car...) are not here

const DEFAULT_LANGUAGE = "Hebrew";
const LANGUAGES = ["Hebrew", "English", "German"];

const PHRASES = {
    ///////////////////// buttons above the blocks /////////////////////
    btnAdd: {
        Hebrew: "הוסף\n< <",
        English: "add\n< <",
        German: "anfügen\n< <"
    },
    btnDelete: {
        Hebrew: "מחק\n> >",
        English: "delete\n> >",
        German: "löschen\n> >"
    },
    btnRed: { Hebrew: "אדום", English: "red", German: "rot" },
    btnBlack: { Hebrew: "שחור", English: "black", German: "schwarz" },
    btnGreen: { Hebrew: "ירוק", English: "green", German: "grün" },
    btnBlue: { Hebrew: "כחול", English: "blue", German: "blau" },
    ///only in record mode
    btnRebuild: { Hebrew: "בנה\nמחדש", English: "re\nBuild", German: "neu\nbauen" },
    btnSave: { Hebrew: "שמור", English: "Save", German: "sichern" },

    ///////////////////// buttons on the green board /////////////////////
    btnContinue: {
        Hebrew: "המשך",
        English: "Continue",
        German: "Weiter"
    },
    btnAutoColor: {
        Hebrew: "שהמערכת תבחר את הצבעים עבורי ",
        English: "Let the system choose the colors",
        German: "Das System soll die Farben wählen"
    },
    btnManualColor: {
        Hebrew: "מעדיף/ה לבחור את הצבעים בעצמי",
        English: "I prefer to choose the colors myself",
        German: "Ich wähle die Farben lieber selbst"
    },

    ///////////////////// green board: start and training /////////////////////
    init: {
        Hebrew: [
            "במסך זה יופיעו הנחיות",
            "מאחוריך מספר לבנים לבניית המודל",
            "[אחרי שראינו את האבנים יש להקליק על כפתור [המשך",
            "הקלקה פרושה להצביע עם הקרן על הכפתור וללחוץ על ההדק"
        ],
        English: [
            "Instructions will appear on this board",
            "Behind you are blocks for building the model",
            "After looking at the blocks, click the [Continue] button",
            "To click, point the ray at the button and pull the trigger"
        ],
        German: [
            "Auf dieser Tafel erscheinen die Anweisungen",
            "Hinter Ihnen liegen Bausteine für das Modell",
            "Sehen Sie sich die Steine an und klicken Sie auf [Weiter]",
            "Klicken: mit dem Strahl auf die Schaltfläche zeigen",
            "und den Abzug drücken"
        ]
    },
    editID: {
        Hebrew: [
            "יש ללחוץ (להקליק) בתוך כל שדה שחור",
            "ולאחר שנפתחה המקלדת, להזין את",
            "המספרים שקיבלת ממנהלת הניסוי",
            "אם לא קיבלת מספר ניסוי, יש להשאירו ריק",
            "לסיום לחצ/י המשך",
            "",
            "",
            "",
            "",
            ""
        ],
        English: [
            "Click inside each black field and, when the",
            "keyboard opens, enter the numbers you received",
            "from the experimenter",
            "If you did not get an experiment number, leave it empty",
            "When you are done, click Continue",
            "", "", "", "", ""
        ],
        German: [
            "Klicken Sie in jedes schwarze Feld und geben Sie über die",
            "Tastatur die Nummern ein, die Sie von der",
            "Versuchsleitung erhalten haben",
            "Ohne Versuchsnummer lassen Sie das Feld bitte leer",
            "Klicken Sie zum Abschluss auf Weiter",
            "", "", "", "", ""
        ]
    },
    experimentIdLabel: {
        Hebrew: "מספר ניסוי",
        English: "Experiment number",
        German: "Versuchsnummer"
    },
    participantIdLabel: {
        Hebrew: "מספר משתתף/ת",
        English: "Participant number",
        German: "Teilnahmenummer"
    },
    selectBlock: {
        Hebrew: [
            "ניתן לבחור את אחת מאבני הבניין שמאחוריך",
            "על ידי לחיצה (הקלקה) על אחת מן הבליטות",
            " המופיעות על גבי האבן",
            " לחיצה תצבע את הבליטה בצבע צהוב",
            "",
            "נא בחר/י את האבן הארוכה ביותר",
            " ואז לחצ/י על המשך"
        ],
        English: [
            "You can select one of the blocks behind you",
            "by clicking one of the studs",
            "on the block",
            "The click turns the stud yellow",
            "",
            "Please select the longest block",
            "and then click Continue"
        ],
        German: [
            "Sie können einen der Bausteine hinter Ihnen auswählen,",
            "indem Sie auf eine der Noppen",
            "auf dem Stein klicken",
            "Die Noppe wird dadurch gelb",
            "",
            "Bitte wählen Sie den längsten Stein aus",
            "und klicken Sie dann auf Weiter"
        ]
    },
    colorButtons: {
        Hebrew: [
            "מעל אבני הבניין, מופיע לוח עם כפתורים שונים",
            " שישמשו אותך לאורך הניסוי",
            "",
            "נא לחצ/י על כפתור",
            " לבחירת צבע אדום לאבן",
            " [אדום] "
        ],
        English: [
            "Above the blocks there is a panel with buttons",
            "that you will use throughout the experiment",
            "",
            "Please click the button",
            "that colors the block red",
            "[red]"
        ],
        German: [
            "Über den Bausteinen sehen Sie Schaltflächen,",
            "die Sie während des ganzen Versuchs verwenden",
            "",
            "Bitte klicken Sie auf die Schaltfläche,",
            "die den Stein rot färbt",
            "[rot]"
        ]
    },
    rotateButtons: {
        Hebrew: [
            "",
            " לרשותך גם כפתורים לסיבוב האבן",
            "",
            "הכפתורים יפעלו על האבן שנבחרה:",
            "",
            " סובב/י את האבן למצב עומד על ידי בחירת כפתור מתאים ",
            "  אבן שוכבת אופקית [ / ]",
            "אבן עומדת [ | ]",
            "אבן שוכבת אנכית [ -- ] "
        ],
        English: [
            "",
            "There are also buttons for rotating the block",
            "",
            "The buttons act on the selected block:",
            "",
            "Click the matching button to make the block stand up",
            "Block lying front to back [ / ]",
            "Block standing [ | ]",
            "Block lying side to side [ --- ]"
        ],
        German: [
            "",
            "Es gibt auch Schaltflächen zum Drehen des Steins",
            "",
            "Sie wirken auf den ausgewählten Stein:",
            "",
            "Stellen Sie den Stein mit der passenden Schaltfläche auf",
            "Stein liegt von vorne nach hinten [ / ]",
            "Stein steht [ | ]",
            "Stein liegt von links nach rechts [ --- ]"
        ]
    },
    modelScreen: {
        Hebrew: [
            "משמאלך בסיס למודל",
            "",
            "בחר/י את המודל",
            " M1 ",
            "על ידי לחיצה (הקלקה) על הבליטה שבו",
            " כך שהיא תיצבע בצבע צהוב",
            "",
            "לאחר מכן לחצ/י המשך"
        ],
        English: [
            "On your left there is a base for a model",
            "",
            "Select the model",
            "M1",
            "by clicking its stud",
            "so that it turns yellow",
            "",
            "Then click Continue"
        ],
        German: [
            "Links von Ihnen steht die Basis für ein Modell",
            "",
            "Wählen Sie das Modell",
            "M1",
            "aus, indem Sie auf seine Noppe klicken,",
            "sodass sie gelb wird",
            "",
            "Klicken Sie danach auf Weiter"
        ]
    },
    trainingScreen: {
        Hebrew: [
            "לפני הוספת אבן למודל יש לבחור בליטה במודל",
            " ובליטה בחלק המתחבר כך שיצבעו בצבע צהוב",
            " לאחר מכן יש ללחוץ על כפתור [>>]. לאחר ",
            "לחיצה על כפתור זה, האבן תוצמד למודל",
            " והנקודות שנבחרו יתלכדו",
            "",
            "להסרת האבן האחרונה שנוספה למודל ",
            "יש ללחוץ על כפתור [<<].כעת ",
            "חבר/י מספר אבנים למודל על פי הנחיות המנחה"
        ],
        English: [
            "Before adding a block, select a stud on the model",
            "and a stud on the block, so that both turn yellow",
            "Then click the [<<] button",
            "The block will be attached to the model",
            "and the selected points will be joined",
            "",
            "To remove the last block that was added",
            "click the [>>] button",
            "Now add several blocks to the model",
            "as the experimenter tells you"
        ],
        German: [
            "Wählen Sie vor dem Anfügen eine Noppe am Modell und",
            "eine Noppe am Stein aus, sodass beide gelb werden",
            "Klicken Sie danach auf die Schaltfläche [<<]",
            "Der Stein wird an das Modell angefügt",
            "und die gewählten Punkte werden verbunden",
            "",
            "Um den zuletzt angefügten Stein zu entfernen,",
            "klicken Sie auf die Schaltfläche [>>]",
            "Fügen Sie nun mehrere Steine an das Modell an,",
            "wie es Ihnen die Versuchsleitung sagt"
        ]
    },
    ///only in record / takePics mode
    modelName: {
        Hebrew: "שם המודל",
        English: "Model name",
        German: "Modellname"
    },
    forRecord: { Hebrew: "להקלטה", English: "for record", German: "Aufnahme" },

    ///////////////////// green board: part 1 /////////////////////
    part1AutoColor: {
        Hebrew: [
            "",
            "                    ",
            "                    ",
            "",
            "        ",
            "                    לפניך שני בסיסים לבנייה מימין ומשמאל",
            "ובהמשך יופיעו עוד שני בסיסים מאחורי אבני הבנין .  בחר האם",
            "תרצה שהמערכת תבחר עבורך את צבעי החלקים באופן אוטומטי",
            "אבל תתווסף לתוצאה שלך תוספת זמן של 3 דקות.  לדוגמא",
            "אם תסיים את השלב הזה תוך 9 דקות, הזמן שייחשב לציון הסופי",
            "יהיה 12 דקות. או שתבחר את הצבעים בעצמך, כמו בתרגול",
            "ואז הזמן שיירשם הוא הזמן המדויק שתבצע בפועל, ללא תוספות",
            "",
            ""
        ],
        English: [
            "", "", "",
            "In front of you are two bases, on the right and left",
            "Later, two more will appear behind the blocks",
            "",
            "Choose whether the system will choose the colors of the",
            "parts for you automatically, but then 3 minutes will be",
            "added to your result. For example, if you finish this part",
            "in 9 minutes, the time for the final score will be 12 minutes",
            "Or choose the colors yourself, as in the training,",
            "and then the time recorded is the exact time",
            "it took you, with nothing added"
        ],
        German: [
            "", "", "",
            "Vor Ihnen stehen rechts und links zwei Basen",
            "Später erscheinen zwei weitere hinter den Bausteinen",
            "",
            "Wählen Sie, ob das System die Farben der Teile",
            "automatisch für Sie wählt. Dann werden 3 Minuten zu Ihrem",
            "Ergebnis addiert. Beispiel: Wenn Sie nach 9 Minuten fertig",
            "sind, zählen für die Endwertung 12 Minuten",
            "Oder wählen Sie die Farben selbst, wie in der Übung",
            "Dann wird genau die Zeit erfasst,",
            "die Sie gebraucht haben, ohne Zuschlag"
        ]
    },
    part1ManualColor: {
        Hebrew: [
            "",
            "",
            "",
            "",
            "",
            "לפניך שני בסיסים לבנייה מימין ומשמאל",
            "",
            ".ובהמשך יופיעו עוד שני בסיסים מאחורי אבני הבנין",
            "",
            ".בשלב זה עליך לבחור את הצבעים בעצמך כמו בתרגול",
            "",
            "",
            "ניתן להתחיל בבנייה  עכשיו",
            ""
        ],
        English: [
            "In front of you are two bases, on the right and left",
            "",
            "Later, two more will appear behind the blocks",
            "",
            "In this part you have to choose the colors",
            "yourself, as in the training",
            "",
            "You can start building now"
        ],
        German: [
            "Vor Ihnen stehen rechts und links zwei Basen",
            "",
            "Später erscheinen zwei weitere hinter den Bausteinen",
            "",
            "In diesem Teil müssen Sie die Farben",
            "selbst wählen, wie in der Übung",
            "",
            "Sie können jetzt mit dem Bauen beginnen"
        ]
    },
    startBuilding: {
        Hebrew: "ניתן להתחיל בבנייה",
        English: "You can start building",
        German: "Sie können mit dem Bauen beginnen"
    },

    ///////////////////// green board: between the parts and part 2 /////////////////////
    ///first line of the summary, above part2AfterManual_1 / part2AfterAuto_1
    part1Time: {
        Hebrew: " עד כה השקעת {time} דקות בבנית 22 צעדים ",
        English: "So far you have spent {time} minutes building 22 steps",
        German: "Bisher haben Sie {time} Minuten für 22 Schritte gebraucht"
    },
    part2AfterManual_1: {
        Hebrew: [
            "",
            "",
            "",
            "",
            "",
            "ביצעת את המשימה ללא היכולת שהמערכת תבחר עבורך את הצבע",
            "",
            "באפשרותך להמשיך כפי שפעלת עד כה ולבצע את בחירת הצבעים בעצמך",
            "",
            "או לשנות את דרך העבודה ולקבל את היכולת שהמערכת תבצע עבורך ",
            "",
            "את בחירת הצבעים באופן אוטומטי",
            ""
        ],
        English: [
            "You did the task without the option of having",
            "the system choose the color for you",
            "",
            "You can continue as before",
            "and choose the colors yourself",
            "",
            "or change the way you work and have the system",
            "choose the colors for you automatically"
        ],
        German: [
            "Sie haben die Aufgabe ohne die Möglichkeit ausgeführt,",
            "dass das System die Farbe für Sie wählt",
            "",
            "Sie können wie bisher weitermachen",
            "und die Farben selbst wählen",
            "",
            "oder Ihre Arbeitsweise ändern und die Farben",
            "automatisch vom System wählen lassen"
        ]
    },
    part2AfterManual_2: {
        Hebrew: [
            "",
            "        ",
            "",
            "",
            "",
            "אם תבחר/י לרכוש את היכולת שהמערכת תבצע עבורך ",
            "את בחירת הצבעים באופן אוטומטי,  תתווסף באופן אוטומטי",
            ".תוספת של 2 דקות לזמן הביצוע שלך כפי שיירשם במערכת",
            ",לדוגמא, אם תסיים את השלב הזה תוך 9 דקות ",
            ".הזמן שייחשב לציון הסופי יהיה 11 דקות",
            "אם תבחר לבצע את הבחירה בעצמך, ההמשך יתבצע כמו בתרגול",
            ".והזמן שיירשם יהיה זמן מדויק, ללא תוספת ",
            "",
            ":בחר את הדרך שבה ברצונך להמשיך",
            ""
        ],
        English: [
            "", "",
            "If you choose to have the system choose the colors",
            "for you automatically, 2 minutes will be added",
            "to your time as recorded in the system",
            "For example, if you finish this part in 9 minutes,",
            "the time for the final score will be 11 minutes",
            "",
            "If you choose the colors yourself, you will continue as in",
            "the training and the exact time will be recorded,",
            "with nothing added",
            "",
            "Choose how you want to continue:"
        ],
        German: [
            "", "",
            "Wenn das System die Farben automatisch für Sie",
            "wählen soll, werden 2 Minuten zu Ihrer",
            "erfassten Zeit addiert",
            "Beispiel: Wenn Sie nach 9 Minuten fertig sind,",
            "zählen für die Endwertung 11 Minuten",
            "",
            "Wenn Sie die Farben selbst wählen, geht es weiter wie in",
            "der Übung und es wird die genaue Zeit erfasst,",
            "ohne Zuschlag",
            "",
            "Wählen Sie, wie Sie weitermachen möchten:"
        ]
    },
    part2AfterAuto_1: {
        Hebrew: [
            "",
            "",
            "",
            "",
            "",
            "השתמשת ביכולת שהמערכת בחרה עבורך את הצבעים באופן אוטומטי ",
            "",
            " ובשל כך נוספו לזמן שלך 3 דקות. כעת, תוכל לבחור ",
            "",
            " אם להמשיך להשתמש ביכולת האוטומטית לבחירת הצבע",
            "",
            "או לבצע את השלב הזה ללא תמיכה אוטומטית ",
            "",
            ".ולבחור את הצבעים בעצמך",
            "",
            "(לחץ המשך)",
            "",
            ""
        ],
        English: [
            "You used the option of having the system choose",
            "the colors for you automatically,",
            "so 3 minutes were added to your time",
            "",
            "Now you can keep using the automatic color choice",
            "",
            "or do this part without it",
            "and choose the colors yourself",
            "",
            "(click Continue)"
        ],
        German: [
            "Sie haben die Farben automatisch",
            "vom System wählen lassen,",
            "daher wurden 3 Minuten zu Ihrer Zeit addiert",
            "",
            "Sie können die automatische Farbwahl weiter verwenden",
            "",
            "oder diesen Teil ohne sie ausführen",
            "und die Farben selbst wählen",
            "",
            "(klicken Sie auf Weiter)"
        ]
    },
    part2AfterAuto_2: {
        Hebrew: [
            "",
            "",
            "",
            "",
            "",
            "אם תבחר/י להמשיך עם היכולת",
            ",תתווסף הפעם תוספת של 2 דקות לזמן הביצוע שלך",
            "",
            ",לדוגמא, אם תסיים את השלב הזה תוך 9 דקות",
            ".הזמן שייחשב לציון הסופי יהיה 11 דקות",
            "",
            "אם תבחר לבצע את הבחירה בעצמך, שלב זה יתבצע כמו בתרגול",
            "",
            ".והזמן שיירשם יהיה זמן מדויק, ללא תוספת",
            "",
            ":בחר את הדרך שבה ברצונך להמשיך",
            "",
            ""
        ],
        English: [
            "", "",
            "If you choose to keep the automatic color choice,",
            "this time 2 minutes will be added to your time",
            "",
            "For example, if you finish this part in 9 minutes,",
            "the time for the final score will be 11 minutes",
            "",
            "If you choose the colors yourself, this part will be done",
            "as in the training and the exact time will be recorded,",
            "with nothing added",
            "",
            "Choose how you want to continue:"
        ],
        German: [
            "", "",
            "Wenn Sie die automatische Farbwahl behalten, werden",
            "diesmal 2 Minuten zu Ihrer Zeit addiert",
            "",
            "Beispiel: Wenn Sie nach 9 Minuten fertig sind,",
            "zählen für die Endwertung 11 Minuten",
            "",
            "Wenn Sie die Farben selbst wählen, läuft dieser Teil wie",
            "die Übung ab und es wird die genaue Zeit erfasst,",
            "ohne Zuschlag",
            "",
            "Wählen Sie, wie Sie weitermachen möchten:"
        ]
    },
    continueAndBuild: {
        Hebrew: "לחץ המשך והתחל בבנייה",
        English: "Click Continue and start building",
        German: "Klicken Sie auf Weiter und beginnen Sie mit dem Bauen"
    },
    lastScreen: {
        Hebrew: "תודה רבה. הורד את המשקפיים והחזר אותם לנסיין",
        English: [
            "Thank you very much",
            "Take off the headset and return it to the experimenter"
        ],
        German: [
            "Vielen Dank",
            "Bitte nehmen Sie die Brille ab und geben Sie sie",
            "der Versuchsleitung zurück"
        ]
    },

    ///////////////////// one-line messages in front of the participant /////////////////////
    blocksMenu: {
        Hebrew: "תפריט אבני בניין",
        English: "Building blocks menu",
        German: "Baustein-Menü"
    },
    firstStep: {
        Hebrew: "\u202Bנא לבצע את שלב 1 במודל {model}, לפי התמונה שלמעלה\u202C",
        English: "Please do step 1 in Model {model}, following the above picture",
        German: "Bitte Schritt 1 in Modell {model} nach dem Bild oben ausführen"
    },
    nextStepSameModel: {
        Hebrew: "\u202Bיפה מאד. נא לבצע את השלב הבא, שלב {step}, במודל זה ({model})\u202C",
        English: "Very good. Please do next step {step} in this Model ({model})",
        German: "Sehr gut. Bitte Schritt {step} in diesem Modell ({model}) ausführen"
    },
    nextStepOtherModel: {
        Hebrew: "\u202Bיפה מאד. נא לבצע את שלב {step} במודל {model} (נמצא במקום אחר)\u202C",
        English: "Very good. Please do step {step} in Model {model} (located in other place)",
        German: "Sehr gut. Bitte Schritt {step} in Modell {model} ausführen (an anderer Stelle)"
    },
    repeatStepSameModel: {
        Hebrew: "\u202Bנא לבצע שוב את שלב {step} במודל זה ({model})\u202C",
        English: "Please do again step {step} in this Model ({model})",
        German: "Bitte Schritt {step} in diesem Modell ({model}) wiederholen"
    },
    repeatStepOtherModel: {
        Hebrew: "\u202Bנא לבצע שוב את שלב {step} במודל ({model})\u202C",
        English: "Please do again step {step} in Model ({model})",
        German: "Bitte Schritt {step} in Modell ({model}) wiederholen"
    },
    wrongMove: {
        Hebrew: "{number} מהלך שגוי. הורד את האבן [<<] ונסה שוב",
        English: "Wrong move. Remove the block [>>] and try again",
        German: "Falscher Zug. Stein entfernen [>>] und erneut versuchen"
    },
    noMoreSteps: {
        Hebrew: "אין עוד שלבים",
        English: "no more steps",
        German: "Keine weiteren Schritte"
    },
    waitForConnection: {
        Hebrew: "לא ניתן להקליק עד שיושלם חיבור האבן הקודמת",
        English: "You can't click until the previous block is connected",
        German: "Klicken ist erst möglich, wenn der vorige Stein verbunden ist"
    },
    deleteWrongFirst: {
        Hebrew: "יש למחוק קודם את האבן השגויה",
        English: "First delete the wrong block",
        German: "Bitte zuerst den falschen Stein löschen"
    },
    chooseColorsFirst: {
        Hebrew: "יש לבחור במסך הירוק מאחוריך כיצד ייבחרו הצבעים, ואז להתחיל בבנייה",
        English: "On the green board behind you, choose how to set the colors, then start building",
        German: "Bitte auf der grünen Tafel hinter Ihnen die Farbwahl festlegen, dann bauen"
    },
    part1Done: {
        Hebrew: "סיימת את השלב הראשון. התבונן/י במסך הירוק מאחוריך להוראות",
        English: "You finished the first part. See the green board behind you for instructions",
        German: "Teil 1 ist fertig. Anweisungen auf der grünen Tafel hinter Ihnen"
    },
    experimentDone: {
        Hebrew: "סיימת את הניסוי. התבונן/י במסך הירוק מאחוריך לפרידה",
        English: "You finished the experiment. See the green board behind you",
        German: "Der Versuch ist beendet. Bitte auf die grüne Tafel hinter Ihnen schauen"
    },

    ///////////////////// not shown in the current flow (older variants) /////////////////////
    groupAConnect: {
        Hebrew: [
            "מימינך ומשמאלך בסיסים לשני מודלים",
            "מאחורי אבני הבניין ישנם שני בסיסים נוספים",
            "",
            "רק לאחר קבלת הוראה מהמנחה ניתן ",
            "להתחיל לבנות את המודלים בהתאם",
            "להסברים שיופיעו מעל אבני הבניין. בהצלחה"
        ],
        English: [
            "On your right and left are bases for two models",
            "Behind the blocks there are two more bases",
            "",
            "Only after the experimenter tells you to,",
            "start building the models following the",
            "instructions above the blocks. Good luck"
        ],
        German: [
            "Rechts und links von Ihnen stehen Basen für zwei Modelle",
            "Hinter den Bausteinen stehen zwei weitere Basen",
            "",
            "Beginnen Sie erst nach Anweisung der Versuchsleitung,",
            "die Modelle nach den Hinweisen",
            "über den Bausteinen zu bauen. Viel Erfolg"
        ]
    },
    groupCConnect: {
        Hebrew: [
            "משמאלך שוב הבסיס למודל",
            "שלושה מודלים נוספים יוצגו לפניך בהמשך",
            "",
            "רק לאחר קבלת הוראה מהמנחה ניתן ",
            "להתחיל לבנות את המודלים בהתאם",
            "להסברים שיופיעו מעל אבני הבניין. בהצלחה"
        ],
        English: [
            "On your left is the base for the model again",
            "Three more models will be shown to you later",
            "",
            "Only after the experimenter tells you to,",
            "start building the models following the",
            "instructions above the blocks. Good luck"
        ],
        German: [
            "Links von Ihnen steht wieder die Basis für das Modell",
            "Drei weitere Modelle werden Ihnen später gezeigt",
            "",
            "Beginnen Sie erst nach Anweisung der Versuchsleitung,",
            "die Modelle nach den Hinweisen",
            "über den Bausteinen zu bauen. Viel Erfolg"
        ]
    },
    waitForPartner: {
        Hebrew: "יש להמתין לתשובת בן הזוג",
        English: "Please wait for your partner's answer",
        German: "Bitte warten Sie auf die Antwort der anderen Person"
    },
    dealDoneSeller: {
        Hebrew: [
            "העסקה התבצעה, ירדו לך ",
            "{timeAdded}",
            "דקות מזמן המבחן לצורך חישוב הבונוס. ",
            "כעת ימשיכו 22 הצעדים הבאים",
            "לחץ המשך כדי להתחיל"
        ],
        English: [
            "The deal was made. For the bonus,",
            "{timeAdded}",
            "minutes were taken off your test time",
            "Now the next 22 steps will follow",
            "Click Continue to start"
        ],
        German: [
            "Der Handel kam zustande. Für den Bonus wurden",
            "{timeAdded}",
            "Minuten von Ihrer Testzeit abgezogen",
            "Nun folgen die nächsten 22 Schritte",
            "Klicken Sie auf Weiter, um zu beginnen"
        ]
    },
    dealDoneBuyer: {
        Hebrew: [
            "העסקה התבצעה, התווספו לך ",
            "{timeAdded}",
            "דקות לזמן המבחן לצורך חישוב הבונוס",
            "כעת ימשיכו 22 הצעדים הבאים",
            "לחץ המשך כדי להתחיל"
        ],
        English: [
            "The deal was made. For the bonus,",
            "{timeAdded}",
            "minutes were added to your test time",
            "Now the next 22 steps will follow",
            "Click Continue to start"
        ],
        German: [
            "Der Handel kam zustande. Für den Bonus wurden",
            "{timeAdded}",
            "Minuten zu Ihrer Testzeit addiert",
            "Nun folgen die nächsten 22 Schritte",
            "Klicken Sie auf Weiter, um zu beginnen"
        ]
    },
    noDeal: {
        Hebrew: [
            "העסקה לא התבצעה. כעת ימשיכו 22 הצעדים הבאים",
            "לחץ המשך כדי להתחיל"
        ],
        English: [
            "The deal was not made. Now the next 22 steps will follow",
            "Click Continue to start"
        ],
        German: [
            "Der Handel kam nicht zustande",
            "Nun folgen die nächsten 22 Schritte",
            "Klicken Sie auf Weiter, um zu beginnen"
        ]
    },
    examA: {
        Hebrew: [
            "בשלב הבא יש לבנות מודל במינימום זמן",
            "מי שיסיים את הבנייה בשלב זה ובשלב",
            "הבא בזמן המהיר ביותר, יקבל בונוס",
            "נא לחצ/י המשך ואז הסתובב/י והתחל/י בבנייה"
        ],
        English: [
            "In the next part, build a model in minimum time",
            "Whoever finishes building in this part and",
            "the next one in the fastest time will get a bonus",
            "Click Continue, then turn around and start building"
        ],
        German: [
            "Bauen Sie im nächsten Teil ein Modell in kürzester Zeit",
            "Wer diesen und den nächsten Teil",
            "am schnellsten fertig baut, erhält einen Bonus",
            "Klicken Sie auf Weiter, drehen Sie sich um und bauen Sie"
        ]
    },
    examADone: {
        Hebrew: "סיימת את שלב הרצה 1 מתוך 2. התבונן/י במסך הירוק מאחוריך להוראות",
        English: "You finished run 1 of 2. See the green board behind you for instructions",
        German: "Durchgang 1 von 2 ist fertig. Anweisungen auf der grünen Tafel hinter Ihnen"
    },
    examB: {
        Hebrew: [
            "הגעת לשלב האחרון בו יש לבנות שני מודלים במינימום זמן",
            "מי שיסיים את הבנייה של השלב הזה והשלב",
            " הקודם בזמן הקצר ביותר יקבל בונוס",
            "נא לחצ/י המשך ואז הסתובב/י והתחל/י בבנייה"
        ],
        English: [
            "This is the last part: build two models in minimum time",
            "Whoever finishes building in this part and",
            "the previous one in the shortest time will get a bonus",
            "Click Continue, then turn around and start building"
        ],
        German: [
            "Letzter Teil: Bauen Sie zwei Modelle in kürzester Zeit",
            "Wer diesen und den vorigen Teil",
            "am schnellsten fertig baut, erhält einen Bonus",
            "Klicken Sie auf Weiter, drehen Sie sich um und bauen Sie"
        ]
    }
};

///the language from the URL (upper/lower case doesn't matter). missing or unknown language = the default
function getLanguage() {
    const requested = new URLSearchParams(window.location.search).get("lang");
    if (!requested) {
        return DEFAULT_LANGUAGE;
    }
    const found = LANGUAGES.find(l => l.toLowerCase() == requested.trim().toLowerCase());
    if (!found) {
        console.warn("unsupported lang: " + requested + ". using " + DEFAULT_LANGUAGE);
    }
    return found || DEFAULT_LANGUAGE;
}

const currentLanguage = getLanguage();

function phrase(name, values = {}) {
    let text = PHRASES[name][currentLanguage];
    if (Array.isArray(text)) {
        text = text.join("\n");
    }
    for (const key in values) {
        text = text.replaceAll("{" + key + "}", values[key]);
    }
    return text;
}
