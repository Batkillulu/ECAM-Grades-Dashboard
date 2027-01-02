// ==UserScript==
// @name         ECAM Grades Dashboard OOP
// @version      3.0.0
// @description  Enhances the ECAM intranet with a clean, real-time grades dashboard.
// @author       Baptiste JACQUIN
// @match        https://espace.ecam.fr/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=ecam.fr
// @grant        none
// @run-at       document-end
// @license      AGPL-3.0; Commercial license available
// ==/UserScript==
//#region 
//
//
//
//
//
// ========================================================================= HI, FELLOW CODER! =========================================================================
//
// If you're trying to take a look at this code and are on VSCode, I suggest you:
// - enable your minimap                                        (Settings > Editor > Minimap: Enabled                       => checked)
// - keep your minimap displayed at all time                    (Settings > Editor > Minimap: Autohide                      => none)
// - set its max width to 200                                   (Settings > Editor > Minimap: Max Column                    => "200")
// - set its font size to 10                                    (Settings > Editor > Minimap: Section Header Font Size      => "10")
// - set its letter spacing to 0.5                              (Settings > Editor > Minimap: Section Header Letter Spacing => "0.5")
// - make sure you enabled the mark section headers             (Settings > Editor > Minimap: Show Mark Section Headers     => checked)
// - a non-native Regex detection of the MARK sections is used  (Settings > Editor > Minimap: Mark Section Header Regex     => "(?<separator>-?)\bMARK:\s?(?<label>.*)$")
// - make sure you enabled the region section headers as well   (Settings > Editor > Minimap: Show Region Section Headers   => checked)
// - and finally make sure to keep its size proportional        (Settings > Editor > Minimap: Size                          => proportional)
//                                                                  or (Right click on minimap > Vertical Size > Proportional)
// - [OPTIONALLY] enable "render characters"                    (Settings > Editor > Minimap: Render Characters             => checked)
//                                                                  or (Right click on minimap > Render Characters)
// 
//      (rendering the characters shortens the height of rows in the minimap, I prefer it like that since this script is quite long)
//
// I've done a bit of styling intended for the minimap with the parameters I gave above, and it should make your reverse-engineering experience much easier!
// Optimal display when the side bar is closed for a 16:9 1080p display.
//
//
// Link for offline test: https://espace.ecam.fr/c/portal/login?redirect=%2Fgroup%2Feducation%2Fnotes&p_l_id=0&ticket=ST-113179-sbwjXieT3GLY9T3fXdsmFp9vCro-tomcat03
// (trying to access espace.ecam.fr wields a link of this sort. It doesn't seem to have a "unique" token or a time limited access, so this link should work for anyone)
//
// =====================================================================================================================================================================
//
//
//
//
// Copyright (C) 2027 Baptiste Jaquin
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published
// by the Free Software Foundation, version 3.
//
// Free for individual student use.
// Institutional or official use requires a commercial license.
//
// Don't hesitate to contact me through my email adress: baptiste.jacquin@ecam.fr
//
//#endregion 

//@ts-check

//#region typedef's
/** @typedef { "en" | "fr" } Language */
/** @typedef {"alt"|"ctrl"|"shift"|"meta"|"repeated"} KeyModifier */
/** 
 * @typedef {{
 *      [semesterNumber: number]: {
 *          __object__: Semester,
 *          __modules__: string[],
 *          modules: {
 *              [moduleName: string]: {
 *                  __object__: Module,
 *                  __subjects__: string[],
 *                  subjects: {
 *                      [subjectName: string]: {
 *                          __object__: Subject, 
 *                          coefficient: number 
 *                      }
 *                  }
 *              }
 *          }
 *      }
 * }} ModuleConfig
 */
//#endregion 



//#region — General functions —





    // MARK: ——————————————————
    ;



    //#region === Add methods to prototypes ===




        // MARK: ——————————————————
        ;





        //#region ———              OBJECT             ———





            // MARK: isConstructible()
            Object.prototype.isConstructible = function () {
                if (typeof this !== "function") return false;

                try {
                    Reflect.construct(String, [], this); // "value" as newTarget, doesn't actually run value's body meaningfully but validates [[Construct]]
                    return true;
                } catch { return false; }
            }



            // MARK: isClass()
            Object.prototype.isClass = function() {
                if (typeof this !== "function") return false;
                return /^class[\s{]/.test(Function.prototype.toString.call(this));
            };



            // MARK: isArguments()
            Object.prototype.isArguments = function () {
                return Object.prototype.toString.call(this) === "[object Arguments]";
            };


            // To avoid the functions from being enumerable (so that it doesn't appear in a for...in)
            Object.defineProperties(Object.prototype, {
                isConstructible:    { writable: true, configurable: true, enumerable: false },
                isClass:            { writable: true, configurable: true, enumerable: false },
                isArguments:        { writable: true, configurable: true, enumerable: false },
            })

        //#endregion 



        //#region ———              STRING              ———




            // MARK: replaceSpacesWithDashes()
            String.prototype.replaceSpacesWithDashes = function () {
                return String(this).replaceAll(/\s/ig, "-")
            };


            // To avoid the functions from being enumerable (so that it doesn't appear in a for...in)
            Object.defineProperties(String.prototype, {
                replaceSpacesWithDashes: { writable: true, configurable: true, enumerable: false },
            })

        //#endregion 




        //#region ———       KEYBOARDEVENT.     ———




            // MARK: toString()
            KeyboardEvent.prototype.toString = function () {
                return ""+
                    `${this.repeat ? "repeated " : ""}`+
                    `${this.altKey ? "alt + " : ""}`+
                    `${this.ctrlKey ? "ctrl + " : ""}`+
                    `${this.shiftKey ? "shift + " : ""}`+
                    `${this.metaKey ? "meta + " : ""}`+
                    `${this.key}`
                ;
            }


            // MARK: toRegExp()
            KeyboardEvent.prototype.toRegExp = function () {
                return RegExp(""+
                    `(?<repeated>${this.repeat ? "repeated " : ""})`+
                    `(?<alt>${this.altKey ? "alt \\+ " : ""})`+
                    `(?<ctrl>${this.ctrlKey ? "ctrl \\+ " : ""})`+
                    `(?<shift>${this.shiftKey ? "shift \\+ " : ""})`+
                    `(?<meta>${this.metaKey ? "meta \\+ " : ""})`+
                    `(?<key>${this.key})`
                );
            }


            // To avoid the functions from being enumerable (so that it doesn't appear in a for...in)
            Object.defineProperties(KeyboardEvent.prototype, {
                toString:   { writable: true, configurable: true, enumerable: false },
                toRegExp:   { writable: true, configurable: true, enumerable: false },
            })

        //#endregion 




        //#region ———            FUNCTION           ———




            // MARK: getArguments()
            Function.prototype.getArguments = function (
                /** @type {IArguments | undefined} */ args = undefined, 
                allowedTypes = undefined
            ) {
                
                const hasArgs = args !== undefined && args.isArguments();
                const hasAllowedTypes = allowedTypes !== undefined && isWellFormedAllowedTypes(allowedTypes);
                const argNames = getFunctionParamNames(this);

                if (!hasArgs && !hasAllowedTypes) {
                    return argNames;
                }

                /**
                 * @type {{[name: string]: { value: any; allowedTypes?: string | (new (...args: any[]) => any) | (string | (new (...args: any[]) => any))[]; }}}
                 */
                const out = {};

                argNames.forEach((name, i) => {
                    /**
                     * @type {{ value: any; allowedTypes?: string | (new (...args: any[]) => any) | (string | (new (...args: any[]) => any))[]; }}
                     */
                    const entry = {};
                    if (hasArgs) entry.value = args[i];
                    if (hasAllowedTypes) entry.allowedTypes = allowedTypes[i];
                    out[name] = entry;
                });

                return out;
            };


            // MARK: getArgument()
            Function.prototype.getArgument = function (
                /** @type {number} */ index, 
                /** @type {IArguments | undefined} */ args = undefined
            ) {
                const getArgs = this.getArguments();

                return (args !== undefined && args.isArguments())
                    ? Object.entries(getArgs)[index]
                    // @ts-ignore
                    : getArgs[index];
            };


            // MARK: getArgumentfromValue()
            Function.prototype.getArgumentFromValue = function (
                /** @type {IArguments} */ args, 
                /** @type {any} */ value, 
                /** @type {string | (new (...args: any[]) => any) | (string | (new (...args: any[]) => any))[]|undefined} */ allowedTypes=undefined
            ) {
                const argsObj = this.getArguments(args, allowedTypes);
                const found = Object.entries(argsObj).find(([, info]) => info.value === value);
                if (!found) {
                    throw new Error(`Couldn't find the given value "${value}" from this function's given args.`);
                }
                return found;
            };


            // To avoid the functions from being enumerable (so that it doesn't appear in a for...in)
            Object.defineProperties(Function.prototype, {
                getArguments:           { writable: true, configurable: true, enumerable: false },
                getArgument:            { writable: true, configurable: true, enumerable: false },
                getArgumentFromValue:   { writable: true, configurable: true, enumerable: false },
            });

        //#endregion 




    //#endregion 




    // MARK: ——————————————————
    ;


    // MARK:                   — internals —
    //#region


        /**
         * Gives the ordinal suffix corresponding to the given number.
         * 
         * An ordinal suffix is the particle after a number to indicate that it represents an index (-st, -nd, -rd, and -th).
         * 
         * @param {number} number The number from which the ordinal suffix is to be obtained.
         * 
         * @returns {string} The ordinal number correponding to the given number.
         */
        function th(number) {
            if (number%100 === 11 || number%100 === 12 || number%100 === 13) {
                return "th";
            }
            return number%10 === 1 ? "st" : (number%10 === 2 ? "nd" : (number%10 === 3 ? "rd" : "th"));
        }

        /**
         * Finds the parameter-list source between the first `(` at `openIndex` and its matching `)`.
         * 
         * @param {string} src 
         * @param {number} openIndex
         */
        function extractBalancedParens(src, openIndex) {
            let depth = 0;
            for (let i = openIndex; i < src.length; i++) {
                if (src[i] === "(") depth++;
                else if (src[i] === ")") {
                    depth--;
                    if (depth === 0) return src.slice(openIndex + 1, i);
                }
            }
            return null; // unbalanced source, shouldn't happen for a real function
        }

        /**
         * Splits `str` on `separator`, ignoring occurrences nested inside (), [], or {}.
         * 
         * @param {string} str 
         * @param {string} separator
         */
        function splitTopLevel(str, separator) {
            const parts = [];
            let depth = 0;
            let current = "";
            for (const c of str) {
                if ("([{".includes(c)) depth++;
                else if (")]}".includes(c)) depth--;

                if (c === separator && depth === 0) {
                    parts.push(current);
                    current = "";
                } else {
                    current += c;
                }
            }
            parts.push(current);
            return parts;
        }

        /**
         * Cuts a single parameter's source off at its top-level default-value `=`, if any.
         * 
         * @param {string} paramStr 
         */
        function stripDefaultValue(paramStr) {
            let depth = 0;
            for (let i = 0; i < paramStr.length; i++) {
                const c = paramStr[i];
                if ("([{".includes(c)) depth++;
                else if (")]}".includes(c)) depth--;
                else if (
                    c === "=" && depth === 0 &&
                    paramStr[i + 1] !== ">" &&                                   // not "=>"
                    !["=", "!", "<", ">"].includes(paramStr[i - 1] ?? "")        // not "==", "!=", "<=", ">="
                ) {
                    return paramStr.slice(0, i).trim();
                }
            }
            return paramStr.trim();
        }

        /**
         * Extracts the parameter names of a function, in declaration order.
         * Handles: normal functions, methods, arrow functions with parens,
         * single-param arrow functions WITHOUT parens (`x => ...`), default
         * values — including ones containing nested calls/arrays/objects
         * (`b = compute(1, 2)`, `b = [1, 2, 3]`) — and rest parameters (`...rest`).
         *
         * @param {Function} func
         * @returns {string[]}
         */
        function getFunctionParamNames(func) {
            if (typeof func !== "function") return [];

            const src = Function.prototype.toString.call(func);
            const openIndex = src.indexOf("(");

            let paramsStr;
            if (openIndex === -1) {
                // Parenless single-param arrow: `x => ...` (optionally `async x => ...`)
                const arrowMatch = src.match(/^\s*(?:async\s+)?([A-Za-z_$][A-Za-z0-9_$]*)\s*=>/);
                paramsStr = arrowMatch ? arrowMatch[1] : "";
            } else {
                paramsStr = extractBalancedParens(src, openIndex) ?? "";
            }

            if (paramsStr.trim() === "") return [];

            return splitTopLevel(paramsStr, ",")
                .map(p => stripDefaultValue(p).replace(/^\.\.\./, "").trim())
                .filter(Boolean);
        }

        /**
         * Loose structural check for "is this a plausible allowedTypes array" —
         * an array whose entries are each a string, a function, or (recursively)
         * another such array of alternatives.
         *
         * @param {any} allowedTypes
         * @returns {boolean}
         */
        function isWellFormedAllowedTypes(allowedTypes) {
            if (!Array.isArray(allowedTypes)) return false;
            const isValidEntry = (/** @type {Function|string|(Function|string)[]} */ entry) =>
                typeof entry === "string" ||
                typeof entry === "function" ||
                (Array.isArray(entry) && entry.every(isValidEntry));
            return allowedTypes.every(isValidEntry);
        }

    //#endregion





    // MARK: ——————————————————



//#endregion General functions















// MARK: ——————————————————





//#region ========= BACKEND =========




    // MARK: _________________________________________
    ;




    // MARK: ———              GRADE               ———
    /**
     * Class representing a grade.
     * 
     * It has informations on the value of the grade, its name, subject, module, semester, coefficient, date, ..., along with various statistics.
     */
    class Grade {





        // MARK:                  — properties —
        //#region


            /** 
             * Value of ***this*** {@link Grade}, a positive float number no greater than 100, as a %. 
             * @type {number}
             */
            #grade;

            /** 
             * Value of the coefficient of ***this*** {@link Grade} in its {@link Subject}, a positive float number no greater than 100, as a %.
             * @type {number}
             */
            #coef;

            /** 
             * Title of ***this*** {@link Grade}.
             * @type {string}
             */
            #title = " — ";

            /** 
             * Date of publication of ***this*** {@link Grade} entered by the administration (default when no date was given: " — ").
             * ***Warning**, may differ from the actual date at which the grade was uploaded on the intranet.* 
             * @type {string}
             */
            #date;

            /** 
             * Value of the class' average of ***this*** {@link Grade}, a positive float number no greater than 100, as a %.
             * @type {number}
             */
            #classAvg = NaN;

            /** 
             * The {@link Subject} of ***this*** {@link Grade}. 
             * @type {Subject}
             */
            #subject;

            /** 
             * The {@link Module} of ***this*** {@link Grade}. 
             * @type {Module}
             */
            #module;

            /** 
             * The {@link Semester} of ***this*** {@link Grade}. 
             * @type {Semester}
             */
            #semester;

            /** 
             * Name of the teacher.s who published ***this*** {@link Grade} (default when no teacher was given: " — "). 
             * @type {string}
             */
            #prof;

            /** 
             * `true` if ***this*** {@link Grade} is enabled (so it counts in the calculation of the averages), `false` otherwise. 
             * @type {boolean}
             */
            #enabled = true;

            /** 
             * `true` if ***this*** {@link Grade} was marked as read, `false` otherwise. 
             * @type {boolean}
             */
            #read = false;

            /** 
             * `true` if ***this*** {@link Grade} is simulated, `false` otherwise. 
             * @type {boolean} 
             * @readonly
             */
            #isSim;

            /** 
             * A 17-digits *wannabe-unique* id number for ***this*** {@link Grade} if it's simulated, built from the time stamp of its creation. `NaN` if it's a real {@link Grade}.
             * @type {number} 
             * @readonly
             */
            #id;



            /**
             * The denominator used for the display of the {@link Grade}s.
             * @type {number}
             */
            static denominator = 100;


            /**
             * The denominator expected to be read from a string on the web site.
             * @readonly
             */
            static parsedDenominator = 20;


            /**
             * Controls whether 0 is the lowest grade value (`false`) or if 1 is the highest grade value (`true`).
             * @type {boolean}
             */
            static reverseOrderValue = false;



            /**
             * Separator used to separate the semester, the module, the subject and the title of a {@link Grade} in its string representation.
             * @type {"\/\/\\"}
             * @readonly
             */
            static gradePathSeparator = "\/\/\\";



            /**
             * Separator used to separate the string representation of multiple grades.
             * @type {"|"}
             * @readonly
             */
            static gradesSeparator = "|";





        //#endregion — properties —




        // MARK:                 — constructor —
        /**
         * Constructs a {@link Grade}.
         * Automatically adds the constructed {@link Grade} to its {@link Subject}'s {@link Subject.grades grades} property.
         * 
         * @param {number|string}   grade           Value of ***this*** {@link Grade}, a positive float number no greater than 100, as a %.
         * @param {number|string}   coef            Value of the coefficient of ***this*** {@link Grade} in its {@link Subject}, a positive float number no greater than 100, as a %.
         * @param {Subject}         subject         The {@link Subject} ***this*** {@link Grade} will belong to.
         * @param {string}          [title=" — "]   Title of ***this*** {@link Grade}. Default value is " — ".
         * @param {boolean}         [isSim=false]   `true` if ***this*** {@link Grade} is simulated, `false` otherwise. `false` by default.
         * @param {number|string}   [classAvg]      Value of the class' average of ***this*** {@link Grade}, a positive float number no greater than 100, as a %. Default value is " — ".
         * @param {string}          [prof=" — "]    Name of the teacher.s who published ***this*** {@link Grade}. Default value is " — ".
         * @param {string}          [date=" — "]    Date of publication of ***this*** {@link Grade} entered by the administration. Default value is " — ". ***Warning**, may differ from the actual date at which the grade was uploaded on the intranet*.
         * @param {number}          [id]            An id number for a simulated {@link Grade}, built from the time stamp of its creation. The id is guaranted to be unique. Leave `undefined` to generate one.
         * @param {boolean}         [enabled=false] Defines whether ***this*** {@link Grade} is enabled. An enabled {@link Grade} is taken into account in the calculation of the average.
         */
        constructor(grade, coef, subject, title=" — ", isSim=false, classAvg=undefined, prof=" — ", date=" — ", id=undefined, enabled=true) {
            this.#grade = typeof grade === "number" ? (grade <= 100 ? (grade >= 0 ? Number(grade) : 0) : 100) : parseFloat(grade);
            this.#coef  = typeof coef === "number" ? (coef <= 100 ? (coef  >= 0 ? Number(coef)  : 0) : 100) : parseFloat(coef);


            this.#subject   = subject;
            this.#module    = subject.module;
            this.#semester  = subject.semester;


            this.#title = title;
            this.#isSim = isSim;

            if (isSim) {
                if (id) {
                    this.#id = id;
                }
                else {
                    const t = new Date();
                    this.#id = parseInt(""
                        + t.getFullYear()
                        + String(t.getMonth())          .padStart(2, "0")
                        + String(t.getDate())           .padStart(2, "0")
                        + String(t.getHours())          .padStart(2, "0")
                        + String(t.getMinutes())        .padStart(2, "0")
                        + String(t.getSeconds())        .padStart(2, "0")
                        + String(t.getMilliseconds())   .padStart(3, "0")
                    );
                }
            }
            else {
                this.#id = NaN;
            }


            if (classAvg) {
                if (typeof classAvg === "number") {
                    this.#classAvg = classAvg <= 20 ? (classAvg >= 0 ? classAvg : 0) : 20;
                }
                else if (!isNaN(parseFloat(classAvg))) {
                    this.#classAvg = parseFloat(classAvg) <= 20 ? (parseFloat(classAvg) >= 0 ? parseFloat(classAvg) : 0) : 20;
                }
            }

            this.#prof      = prof;
            this.#date      = date;

            this.#enabled       = enabled;
            this.#read  = false;

            this.#subject.grades.push(this);
        }


        // MARK:               — encapsulation —
        //#region


            /** 
             * Value of ***this*** {@link Grade}, a positive float number no greater than 100, as a %.
             */
            get grade()     { return this.#grade }
            set grade(value) { this.#grade = value <= 100 ? (value >= 0 ? Number(value) : 0) : 100; }

            /** 
             * Value of the coefficient of ***this*** {@link Grade} in its {@link Subject}, a positive float number no greater than 100, as a %.
             * @type {number}
             */
            get coef()      { return this.#coef }
            /**
             * @param {string | number} value
             */
            set coef(value) {
                if (typeof value === "string") { value = parseFloat(value); }

                this.#coef = value <= 100 ? (value >= 0 ? Number(value) : 0) : 100;
            }

            /** 
             * The {@link Subject} of ***this*** {@link Grade}.
             */
            get subject()   { return this.#subject }
            set subject(value)    { this.#subject = value; }


            /** 
             * The {@link Module} of ***this*** {@link Grade}.
             */
            get module()    { return this.#module }
            set module(value)    { this.#module = value; }

            /** 
             * The {@link Semester} of ***this*** {@link Grade}.
             */
            get semester()  { return this.#semester }

            /** 
             * Title of ***this*** {@link Grade} (default when no title was given: " — ").
             */
            get title()     { return this.#title }
            set title(value) { this.#title = value; }

            /** 
             * `true` if ***this*** {@link Grade} is simulated, `false` otherwise. 
             * @type {boolean} 
             * @readonly
             */
            get isSim()     { return !isNaN(this.#id) }

            /** 
             * A 17-digits *wannabe unique* id number for a simulated {@link Grade}, built from the time stamp of its creation.
             * @readonly
             */
            get id()        { return this.#id }

            /** 
             * Value of the class' average of ***this*** {@link Grade}, a positive float number no greater than 100, as a %.
             * @type {number}
             */
            get classAvg()  { return this.#classAvg }
            /**
             * @param {number|string|undefined} value 
             */
            set classAvg(value) {
                if (typeof value === "string") { value = parseInt(value); }

                this.#classAvg = (!value || isNaN(value)) ? NaN : ( (value) <= 20 ? (value >= 0 ? value : 0) : 20 );
            }

            /** 
             * Name of the teacher.s who published ***this*** {@link Grade} (default when no teacher was given: " — ") 
             */
            get prof()      { return this.#prof }
            set prof(value) { this.#prof = value }

            /**
             * Date of publication of ***this*** {@link Grade} entered by the administration (default when no date was given: " — ").
             * ***Warning**, may differ from the actual date at which the grade was uploaded on the intranet.* 
             */
            get date()      { return this.#date }
            set date(value) { this.#date = value; }

            /** 
             * `true` if ***this*** {@link Grade} is enabled (so it counts in the calculation of the averages), `false` otherwise.
             */
            get enabled()   { return this.#enabled }
            set enabled(value) { this.#enabled = value; }

            /** 
             * `true` if ***this*** {@link Grade} was marked as read, `false` otherwise.
             */
            get read() { return this.#read }
            set read(value) { this.#read = value; }



        //#endregion — encapsulation —




        // MARK:                   — methods —
        //#region

        



            // MARK: toString()
            /**
             * Gives the full string representation of ***this*** {@link Grade}.
             * The returned string representation is can be used as a unique identifier for ***this*** {@link Grade}, but has more information than strictly necessary to ensure unicity,
             * since it also conveys all the data to know about ***this*** {@link Grade} (enabled or not, read or not, id if simulated, classAverage, grade, coef).
             * Looks like:
             * ```
             * `${semesterNumber}${Grade.gradePathSeparator}${moduleName}${Grade.gradePathSeparator}${subjectName}${Grade.gradePathSeparator}${title} : ${grade}/100 vs ${classAvg}/100, ${coef}% ${""|`(${id})`} [${"ON"|"OFF"}${""|", UNREAD"}]`
             * ```
             * @returns The string representation of ***this*** {@link Grade}.
             */
            toString() {
                return "" +
                    this.getUniqueIdentifier() + " : " +
                    this.#grade + "/100 vs " +
                    this.#classAvg + "/100, " +
                    this.#coef + "% " +
                    ( this.#isSim ? "("+this.#id+") " : "" ) +
                    ( this.#isSim ? "("+this.#prof+") " : "")+
                    "("+this.#date+") "+
                    "["+(this.#enabled ? "ON" : "OFF")+( this.#isSim ? "" : ( this.#read ? "" : ", UNREAD") )+"]"
                ;
            }



            // MARK: uniqueIdentifier()
            /**
             * Gives a short string representation of ***this*** {@link Grade}, 
             * shorter than {@link Grade#toString()}.
             * The returned string representation is the smallest string representation 
             * that can be used as a unique identifier of this {@link Grade}.
             * Looks like:
             * ```
             * `${semesterNumber}${Grade.gradePathSeparator}${moduleName}${Grade.gradePathSeparator}${subjectName}${Grade.gradePathSeparator}${title}`
             * ```
             * @returns A short string representation of ***this*** {@link Grade}. Guaranted to be unique for the ***this*** {@link Grade}.
             */
            getUniqueIdentifier() {
                return "" +
                    this.#semester + Grade.gradePathSeparator +
                    this.#module + Grade.gradePathSeparator +
                    this.#subject + Grade.gradePathSeparator +
                    this.#title
                ;
            }




            // MARK: equals()
            /**
             * Verifies that ***this*** {@link Grade} has the exact same informations as the given {@link Grade}
             *
             * @param {Grade} grade The {@link Grade} to compare with ***this*** {@link Grade}
             * @returns `true` if ***this*** {@link Grade} has the exact same informations as the given {@link Grade}, `false` otherwise
             */
            equals(grade) {
                if (grade instanceof Grade) {
                    return ( true
                        && grade.#grade 	    == this.#grade
                        && grade.#classAvg 	    == this.#classAvg
                        && grade.#coef 		    == this.#coef
                        && grade.#semester 	    == this.#semester
                        && grade.#subject 	    == this.#subject
                        && grade.#title 	    == this.#title
                        && grade.#prof 		    == this.#prof
                        && grade.#date 		    == this.#date
                        && grade.#isSim         == this.#isSim
                        && grade.#id            == this.#id
                        && grade.#enabled       == this.#enabled
                        && grade.#read          == this.#read
                    );
                }
                else return false;
            }



            // MARK: correspondsTo()
            /**
             * Checks whether the given Grade's unique descriptor (or the given Grade unique descriptor directly) 
             * is equal to ***this*** {@link Grade}'s unique descriptor.
             * 
             * @param {Grade | string} grade The {@link Grade} (or its unique descriptor string) ***this*** {@link Grade} should correspond to.
             */
            correspondsTo(grade) {
                if (grade instanceof Grade) return this.getUniqueIdentifier() === grade.getUniqueIdentifier();
                else return this.getUniqueIdentifier() === grade;
            }





            // MARK: static average()
            /**
             * Calculates the weighted average between all the given {@link Grade}s' value, rounded to the nearest hundredth of the average.
             *
             * @param {Grade[]} grades          Array of {@link Grade}s to calculate the weighted average from.
             * @param {boolean} [enabledAware]  Controls what grades are taken into account in the calculation: `undefined` (default) = enabled {@link Grade}s only, `true` = disabled {@link Grade}s only, `false` = every {@link Grade}.
             */
            static average(grades, enabledAware=undefined) {
                let avg = 0, totalCoef = 0;

                for (const grade of grades) {
                    if (
                        (
                            (enabledAware === undefined && grade.#enabled)
                            ||
                            (enabledAware === true && !grade.#enabled)
                            ||
                            (enabledAware === false)
                        )
                        && !isNaN(grade.#grade)
                    ) {
                        avg += grade.#grade * grade.#coef;
                        totalCoef += grade.#coef;
                    }
                }

                return Math.round(100*avg/totalCoef)/100;
            }


            // MARK: static classAverage()
            /**
             * Calculates the weighted average between all the given {@link Grade}s' classAvg value,
             * rounded to the nearest hundredth of the average.
             *
             * @param {Grade[]} grades          Array of {@link Grade}s to calculate the weighted class average from.
             * @param {boolean} [enabledAware]  Controls what grades are taken into account in the calculation: `undefined` (default) = enabled {@link Grade}s only, `true` = disabled {@link Grade}s only, `false` = every {@link Grade}.
             */
            static classAverage(grades, enabledAware=undefined) {
                let avg = 0, totalCoef = 0;

                for (const grade of grades) {
                    if (
                        (
                            (enabledAware === undefined && grade.#enabled)
                            ||
                            (enabledAware === true && !grade.#enabled)
                            ||
                            (enabledAware === false)
                        )
                        && !isNaN(grade.#classAvg)
                    ) {
                        avg += grade.#classAvg * grade.#coef;
                        totalCoef += grade.#coef;
                    }
                }

                return Math.round(100*avg/totalCoef)/100;
            }



            // MARK: properFormatDisplay()
            /**
             * Calculates the proper way to display the given {@link Grade} (or number),
             * with respect to the {@link Grade.denominator denominator} and the {@link Grade.reverseOrderValue reverseOrderValue}
             * settings defined by the user.
             * 
             * @param {Grade|number} grade The {@link Grade} (or a number, supposed to be the value of a grade or an average) which's displayable value will be calculated.
             * 
             * @returns {number} A number properly formatted to respect the display settings of the user, calculated from the given {@link Grade} or number (supposed to be the value of a grade or an average).
             */
            static display(grade) {
                const number = grade instanceof Grade ? grade.grade : grade;

                if (Grade.reverseOrderValue) {
                    const x = (number)*(Grade.denominator/100);
                    const d = Grade.denominator;
                    return Math.round(100*((((d-x)*(d-1))/d) + 1))/100
                }
                else {
                    return Math.round(100*(number*(Grade.denominator/100)))/100
                }
            }



            // MARK: updateUpHierarchyStats()
            /**
             * Updates the statistics of ***this*** {@link Grade}, as well as that of the whole hierarchy above it (its {@link Subject}, {@link Module} and {@link Semester}).
             */
            updateUpHierarchyStats() {
                this.#semester.computeStats(this.#module, this.#subject)
            }

        //#endregion — methods —







        // MARK: _________________________________________

    }
    /** @type {any} */ (globalThis).Grade = Grade;



    // MARK: ———             SUBJECT             ———
    /**
     * Class representing a subject.
     * 
     * It has informations on the name of the subject, its grades, module, semester, coefficient, ..., along with various statistics.
     */
    class Subject {





        // MARK:                  — properties —
        //#region 



            /**
             * Name of ***this*** {@link Subject}. 
             * @type {string}
             */
            #name;

            /** 
             * Coefficient of ***this*** {@link Subject} in its {@link Module}, a positive float number no greater than 100, as a %.
             * @type {number} 
             */
            #coef;

            /** 
             * Average of the user for ***this*** {@link Subject}, a positive float number no greater than 100, as a %. 
             * @type {number} 
             */
            #average = NaN;

            /** 
             * Value of the class' average for ***this*** {@link Subject}, a positive float number no greater than 100, as a %. 
             * @type {number} 
             */
            #classAvg = NaN;

            /** 
             * Array of the {@link Grade}s in ***this*** {@link Subject}. 
             * @type {Grade[]} 
             * @readonly 
             */
            #grades = [];

            /** 
             * The {@link Module} of ***this*** {@link Subject}. 
             * @type {Module} 
             */
            #module;

            /**
             * The {@link Semester} of ***this*** {@link Subject}. 
             * @type {Semester} 
             */
            #semester;



            /** 
             * Array of the real {@link Grade}s in ***this*** {@link Subject}. 
             * @type {Grade[]} 
             */
            #realGrades = [];

            /** 
             * Array of the simulated {@link Grade}s in ***this*** {@link Subject}. 
             * @type {Grade[]} 
             */
            #simGrades = [];

            /** 
             * Array of the enabled {@link Grade}s in ***this*** {@link Subject}. 
             * @type {Grade[]} 
             */
            #enabledGrades = [];

            /** 
             * Array of the disabled {@link Grade}s in ***this*** {@link Subject}. 
             * @type {Grade[]} 
             */
            #disabledGrades = [];

            /** 
             * Array of the enabled real {@link Grade}s in ***this*** {@link Subject}. 
             * @type {Grade[]} 
             */
            #enabledRealGrades = [];

            /** 
             * Array of the disabled real {@link Grade}s in ***this*** {@link Subject}. 
             * @type {Grade[]} 
             */
            #disabledRealGrades = [];

            /** 
             * Array of the enabled simulated {@link Grade}s in ***this*** {@link Subject}. 
             * @type {Grade[]} 
             */
            #enabledSimGrades = [];

            /** 
             * Array of the disabled simulated {@link Grade}s in ***this*** {@link Subject}. 
             * @type {Grade[]} 
             */
            #disabledSimGrades = [];

            /** 
             * Total of the coefficients of all the {@link Grade}s in ***this*** {@link Subject}. 
             * @type {number} 
             */
            #totalCoefGrades = NaN;

            /** 
             * Total of the coefficients of all the real {@link Grade}s in ***this*** {@link Subject}. 
             * @type {number} 
             */
            #totalCoefRealGrades = NaN;

            /** 
             * Total of the coefficients of all the enabled {@link Grade}s in ***this*** {@link Subject}. 
             * @type {number} 
             */
            #totalCoefEnabledGrades = NaN;

            /** 
             * Total of the coefficients of all the enabled real {@link Grade}s in ***this*** {@link Subject}. 
             * @type {number} 
             */
            #totalCoefEnabledRealGrades = NaN;



            /** 
             * The {@link SubjectCard} corresponding to ***this*** {@link Subject}. 
             * @type {SubjectCard}
             * @readonly
             */
            #subjectCard;



        //#endregion — properties —





        // MARK:                 — constructor —
        /**
         * Constructs an object of class {@link Subject}.
         * Automatically adds the constructed {@link Subject} to its {@link Module}'s {@link Module.subjects subjects} property, and builds its associated {@link SubjectCard}.
         *
         * @param {string}              name                Name to give to ***this*** {@link Subject}.
         * @param {Module|Semester}     moduleOrSemester    The {@link Module} ***this*** {@link Subject} will belong to, or the {@link Semester} whose undefined {@link Module} ***this*** {@link Subject} will belong to.
         * @param {number}              [coef=100]          Coefficient of ***this*** {@link Subject} in its {@link Module}, a positive float number no greater than 100, as a %. Default value is 100.
         */
        constructor(name, moduleOrSemester, coef=100) {
            this.#name      = name;
            this.#coef      = coef <= 100 ? (coef >= 0 ? coef : 0) : 100;

            if (moduleOrSemester instanceof Module) {
                this.#semester  = moduleOrSemester.semester;
                this.#module    = moduleOrSemester;
            }
            else {
                this.#semester  = moduleOrSemester;
                this.#module    = moduleOrSemester.unclassifiedModule;
            }
            this.#module.addSubjects(this);

            this.#subjectCard = new SubjectCard(this);
        }


        // MARK:               — encapsulation —
        //#region 

            /**
             * Name of ***this*** {@link Subject}.
             */
            get name()      { return this.#name     }
            set name(value) {
                this.#name = value;
            }

            /**
             * Coefficient of ***this*** {@link Subject} in its {@link Module}, a positive float number no greater than 100, as a %.
             */
            get coef()      { return this.#coef }
            set coef(value) { this.#coef = value <= 100 ? (value >= 0 ? value : 0) : 100; }

            /**
             * Value of the class' average of ***this*** {@link Grade}, a positive float number no greater than 100, as a %. @readonly
             */
            get average()   { return this.#average }

            /**
             * Value of the class' average of ***this*** {@link Grade}, a positive float number no greater than 100, as a %. @readonly
             */
            get classAvg()  { return this.#classAvg }

            /**
             * Array of the {@link Grade}s in ***this*** {@link Subject}. @readonly
             */
            get grades()    { return this.#grades }

            /**
             * The {@link Module} of ***this*** {@link Subject}.
             */
            get module()    { return this.#module }
            set module(value)    {
                const oldMod = this.#module;
                delete oldMod.subjects[this.#name];
                this.#module = value;
                this.#module.subjects[this.#name] = this;
            }

            /**
             * The {@link Semester} of ***this*** {@link Subject}.
             * @readonly
             */
            get semester()  { return this.#semester }



            /**
             * Array of the real {@link Grade}s in ***this*** {@link Subject}. @readonly
             */
            get realGrades() { return this.#realGrades }

            /**
             * Array of the simulated {@link Grade}s in ***this*** {@link Subject}. @readonly
             */
            get simGrades() { return this.#simGrades }

            /**
             * Array of the enabled {@link Grade}s in ***this*** {@link Subject}. @readonly
             */
            get enabledGrades() { return this.#enabledGrades }

            /**
             * Array of the disabled {@link Grade}s in ***this*** {@link Subject}. @readonly
             */
            get disabledGrades() { return this.#disabledGrades }

            /**
             * Array of the enabled real {@link Grade}s in ***this*** {@link Subject}. @readonly
             */
            get enabledRealGrades() { return this.#enabledRealGrades }

            /**
             * Array of the disabled real {@link Grade}s in ***this*** {@link Subject}. @readonly
             */
            get disabledRealGrades() { return this.#disabledRealGrades }

            /**
             * Array of the enabled simulated {@link Grade}s in ***this*** {@link Subject}. @readonly
             */
            get enabledSimGrades() { return this.#enabledSimGrades }

            /**
             * Array of the disabled simulated {@link Grade}s in ***this*** {@link Subject}. @readonly
             */
            get disabledSimGrades() { return this.#disabledSimGrades }

            /**
             * Total of the coefficients of all the {@link Grade}s in ***this*** {@link Subject}. @readonly
             */
            get totalCoefGrades() { return this.#totalCoefGrades }

            /**
             * Total of the coefficients of all the real {@link Grade}s in ***this*** {@link Subject}. @readonly
             */
            get totalCoefRealGrades() { return this.#totalCoefRealGrades }

            /**
             * Total of the coefficients of all the simulated {@link Grade}s in ***this*** {@link Subject}. @readonly
             */
            get totalCoefSimGrades() { return this.#totalCoefGrades && this.#totalCoefRealGrades ? (this.#totalCoefGrades - this.#totalCoefRealGrades) : undefined }

            /**
             * Total of the coefficients of all the enabled {@link Grade}s in ***this*** {@link Subject}. @readonly
             */
            get totalCoefEnabledGrades() { return this.#totalCoefEnabledGrades }

            /**
             * Total of the coefficients of all the enabled real {@link Grade}s in ***this*** {@link Subject}. @readonly
             */
            get totalCoefEnabledRealGrades() { return this.#totalCoefEnabledRealGrades }

            /**
             * Total of the coefficients of all the enabled simulated {@link Grade}s in ***this*** {@link Subject}. @readonly
             */
            get totalCoefEnabledSimGrades() { return this.#totalCoefEnabledGrades && this.#totalCoefEnabledRealGrades ? (this.#totalCoefEnabledGrades - this.#totalCoefEnabledRealGrades) : undefined }



        //#endregion — encapsulation —





        // MARK:                   — methods —
        //#region 




            // MARK: toString()
            /**
             * Gives the string representation of ***this*** {@link Subject}, formatted as such:
             * ```
             * `${this.#semester}${Grade.gradePathSeparator}${this.#module}${Grade.gradePathSeparator}${this.#name}`
             * ```
             */
            toString() {
                return ""+this.#semester + Grade.gradePathSeparator + this.#module + Grade.gradePathSeparator + this.#name
            }




            // MARK: equals()
            /**
             * Checks whether ***this*** {@link Subject} contains the same exact informations as the given `subject`.
             *
             * @param {any} subject
             * @returns {boolean}
             */
            equals(subject) {
                if (!(subject instanceof Subject)) {
                    return false;
                }

                if (true
                    && this.#name == subject.#name
                    && this.#module.equals(subject.#module)
                    && this.#semester.equals(subject.#semester)
                ) {
                    return true;
                }

                return false;
            }



            // MARK: static average()
            /**
             * Calculates the weighted average of the given array of {@link Subject}s.
             * 
             * @param  {...Subject} subjects 
             */
            static average(...subjects) {
                let avg = 0, totalSubjCoef = 0;

                for (const subject of subjects) {
                    if (!isNaN(subject.#average)) {
                        avg += subject.#average * subject.#coef
                        totalSubjCoef += subject.#coef;
                    }
                }

                return Math.round(100*avg/totalSubjCoef)/100;
            }



            // MARK: static classAverage()
            /**
             * Calculates the weighted class average of the given array of {@link Subject}s.
             * 
             * @param  {...Subject} subjects 
             */
            static classAverage(...subjects) {
                let avg = 0, totalSubjCoef = 0;

                for (const subject of subjects) {
                    if (!isNaN(subject.#classAvg)) {
                        avg += subject.#classAvg * subject.#coef
                        totalSubjCoef += subject.#coef;
                    }
                }

                return Math.round(100*avg/totalSubjCoef)/100;
            }




            // MARK: computeStats()
            /**
             * Computes the total coefficients, the average and the class average of ***this*** {@link Subject}.
             */
            computeStats() {
                //#region
                let /** @type {Grade[]} */ realGrades=[],
                    /** @type {Grade[]} */ simGrades=[],
                    /** @type {Grade[]} */ enabledGrades=[],
                    /** @type {Grade[]} */ disabledGrades=[],
                    /** @type {Grade[]} */ enabledRealGrades=[],
                    /** @type {Grade[]} */ disabledRealGrades=[],
                    /** @type {Grade[]} */ enabledSimGrades=[],
                    /** @type {Grade[]} */ disabledSimGrades=[],

                    /** @type {number}  */ totalCoefGrades = 0,
                    /** @type {number}  */ totalCoefRealGrades = 0,
                    /** @type {number}  */ totalCoefEnabledGrades = 0,
                    /** @type {number}  */ totalCoefEnabledRealGrades = 0
                ;
                //#endregion

                for (const grade of this.grades) {

                    totalCoefGrades += grade.coef;

                    switch ((grade.enabled ? "enabled " : "disabled ") + (grade.isSim ? "sim " : "real ") + "grade") {

                        case "disabled real grade":
                            disabledGrades      .push(grade);
                            realGrades          .push(grade);
                            disabledRealGrades  .push(grade);

                            totalCoefRealGrades         += grade.coef;
                        break;

                        case "enabled real grade":
                            enabledGrades       .push(grade);
                            realGrades          .push(grade);
                            enabledRealGrades   .push(grade);

                            totalCoefRealGrades         += grade.coef;
                            totalCoefEnabledGrades      += grade.coef;
                            totalCoefEnabledRealGrades  += grade.coef;
                        break;

                        case "disabled sim grade":
                            disabledGrades      .push(grade);
                            simGrades           .push(grade);
                            disabledSimGrades   .push(grade);
                        break;

                        case "enabled sim grade":
                            enabledGrades       .push(grade);
                            simGrades           .push(grade);
                            enabledSimGrades    .push(grade);

                            totalCoefEnabledGrades      += grade.coef;
                        break;

                    }

                }

                this.#realGrades = realGrades;
                this.#simGrades = simGrades;

                this.#enabledRealGrades          = enabledRealGrades;
                this.#disabledRealGrades         = disabledRealGrades;

                this.#enabledSimGrades           = enabledSimGrades;
                this.#disabledSimGrades          = disabledSimGrades;

                this.#totalCoefGrades            = Math.round(totalCoefGrades);
                this.#totalCoefRealGrades        = Math.round(totalCoefRealGrades);
                this.#totalCoefEnabledGrades     = Math.round(totalCoefEnabledGrades);
                this.#totalCoefEnabledRealGrades = Math.round(totalCoefEnabledRealGrades);

                this.#average   = Grade.average(this.#grades);
                this.#classAvg  = Grade.classAverage(this.#grades);

                return this;
            }



            // MARK: updateUpHierarchyStats()
            /**
             * Updates the statistics of ***this*** {@link Subject}, as well as that of the whole hierarchy above it (its {@link Module} and {@link Semester}).
             */
            updateUpHierarchyStats() {
                this.#semester.computeStats(this.#module, this)
            }

        //#endregion — methods —







        // MARK: _________________________________________

    }
    /** @type {any} */ (globalThis).Subject = Subject;


    // MARK: ———             MODULE             ———
    /**
     * Class representing a module.
     * 
     * It has information on the name of the module, its subjects, semester, ... along with various statistics.
     */
    class Module {





        // MARK:                 — properties —
        //#region 



            /**
             * Name of ***this*** {@link Module}. 
             * @type {string}
             */
            #name;

            /** 
             * The {@link Semester} of ***this*** {@link Module}. 
             * @type {Semester} 
             */
            #semester;

            /** 
             * Average of the user for ***this*** {@link Module}, a positive float number no greater than 100, as a %.
             * @type {number} 
             */
            #average = NaN;

            /** 
             * Value of the class' average for ***this*** {@link Module}, a positive float number no greater than 100, as a %.
             * @type {number}
             */
            #classAvg = NaN;

            /** 
             * Object of all the {@link Subject}s in ***this*** {@link Module}, with the {@link Subject}'s name as key and the {@link Subject} itself as value. 
             * @type {Object.<string, Subject>} 
             */
            #subjects = {};



            /** 
             * Array of the {@link Grade}s in ***this*** {@link Module}. 
             * @type {Grade[]}
             */
            #grades = [];

            /** 
             * Array of the real {@link Grade}s in ***this*** {@link Module}. 
             * @type {Grade[]}
             */
            #realGrades = [];

            /** 
             * Array of the simulated {@link Grade}s in ***this*** {@link Module}. 
             * @type {Grade[]}
             */
            #simGrades = [];

            /** 
             * Array of the enabled real {@link Grade}s in ***this*** {@link Module}. 
             * @type {Grade[]}
             */
            #enabledRealGrades = [];

            /** 
             * Array of the disabled real {@link Grade}s in ***this*** {@link Module}. 
             * @type {Grade[]}
             */
            #disabledRealGrades = [];

            /** 
             * Array of the enabled simulated {@link Grade}s in ***this*** {@link Module}. 
             * @type {Grade[]}
             */
            #enabledSimGrades = [];

            /** 
             * Array of the disabled simulated {@link Grade}s in ***this*** {@link Module}. 
             * @type {Grade[]}
             */
            #disabledSimGrades = [];



            /** 
             * Total of the coefficients of all the {@link Subject}s in ***this*** {@link Module}. 
             * @type {number}
             */
            #totalCoefSubjects = NaN;

            /** 
             * Total of the coefficients of all the {@link Subject}s that don't have any {@link Grade}s in ***this*** {@link Module}. 
             * @type {number}
             */
            #totalCoefSubjectsNoGrade = NaN;

            /** 
             * Total of the coefficients of all the {@link Subject}s that don't have any enabled {@link Grade}s in ***this*** {@link Module}. 
             * @type {number}
             */
            #totalCoefSubjectsNoEnabledGrade = NaN;



            /** 
             * Total of the coefficients of all the {@link Grade}s in ***this*** {@link Module}. 
             * @type {number}
             */
            #totalCoefGrades = NaN;

            /** 
             * Total of the coefficients of all the real {@link Grade}s in ***this*** {@link Module}. 
             * @type {number}
             */
            #totalCoefRealGrades = NaN;

            /** 
             * Total of the coefficients of all the enabled {@link Grade}s in ***this*** {@link Module}. 
             * @type {number}
             */
            #totalCoefEnabledGrades = NaN;

            /** 
             * Total of the coefficients of all the enabled real {@link Grade}s in ***this*** {@link Module}. 
             * @type {number}
             */
            #totalCoefEnabledRealGrades = NaN;



            /** 
             * All the {@link Subject}s in ***this*** {@link Module} that have an average **no greater than 100**. 
             * @type {Subject[]}
             */
            #subjectsBelow100 = [];

            /** 
             * All the {@link Subject}s in ***this*** {@link Module} that have an average **strictly greater than 100**. 
             * @type {Subject[]}
             */
            #subjectsAbove100 = [];

            /** 
             * All the {@link Subject}s in ***this*** {@link Module} that have an average of their real grades only **no greater than 100**. 
             * @type {Subject[]}
             */
            #subjectsReallyBelow100 = [];

            /** 
             * All the {@link Subject}s in ***this*** {@link Module} that have an average of their real grades only **strictly greater than 100**. 
             * @type {Subject[]}
             */
            #subjectsReallyAbove100 = [];

            /** 
             * All the {@link Subject}s in ***this*** {@link Module} that don't have any {@link Grade}. 
             * @type {Subject[]}
             */
            #subjectsNoGrade = [];

            /** 
             * All the {@link Subject}s in ***this*** {@link Module} that don't have any enabled {@link Grade}. 
             * @type {Subject[]}
             */
            #subjectsNoEnabledGrade = [];



            /**
             * The {@link ModuleCard} corresponding to ***this*** {@link Module}. 
             * @type {ModuleCard} 
             * @readonly 
             */
            #moduleCard;


            /** 
             * Name given to the unclassified module of a semester.
             * @type {"\_\_#unclassified#\_\_"}
             * @readonly
             */
            static unclassified = "__#unclassified#__";


        //#endregion — properties —





        // MARK:                 — constructor —
        /**
         * Constructs an object of class {@link Module} from its given name.
         * Automatically adds the constructed {@link Module} to its {@link Semester}'s {@link Semester.modules modules} property, and builds its associated {@link ModuleCard}.
         *
         * @param {string}      name        Name of ***this*** {@link Module}.
         * @param {Semester}    semester    The {@link Semester} ***this*** {@link Module} will belong to.
         */
        constructor(name, semester) {
            this.#name = name;

            this.#semester = semester;
            semester.addModules(this);

            this.#moduleCard = new ModuleCard(this);
        }


        // MARK:               — encapsulation —
        //#region 

            /**
             * Name of ***this*** {@link Module}. @type {string}
             */
            get name()      { return this.#name }
            set name(value) { this.#name = value; }



            /**
             * Value of the class' average of ***this*** {@link Module}, a positive float number no greater than 100, as a %. 
             * @readonly
             */
            get average()   { return this.#average }

            /**
             * Value of the class' average of ***this*** {@link Module}, a positive float number no greater than 100, as a %. 
             * @readonly
             */
            get classAvg()  { return this.#classAvg }



            /**
             * Object of the {@link Subject}s (or their name) in ***this*** {@link Module}, with the {@link Subject}'s name as key and the {@link Subject} as value (or its name). 
             * @readonly
             */
            get subjects()  { return this.#subjects }

            /**
             * The {@link Semester} of ***this*** {@link Module}.
             * @readonly
             */
            get semester()  { return this.#semester }

            /**
             * Array of the {@link Grade}s in ***this*** {@link Module}. 
             * @readonly
             */
            get grades()    { return this.#grades }

            /**
             * Array of the real {@link Grade}s in ***this*** {@link Module}. 
             * @readonly
             */
            get realGrades() { return this.#realGrades }

            /**
             * Array of the simulated {@link Grade}s in ***this*** {@link Module}. 
             * @readonly
             */
            get simGrades() { return this.#simGrades }

            /**
             * Array of the enabled real {@link Grade}s in ***this*** {@link Module}. 
             * @readonly
             */
            get enabledRealGrades() { return this.#enabledRealGrades }

            /**
             * Array of the disabled real {@link Grade}s in ***this*** {@link Module}. 
             * @readonly
             */
            get disabledRealGrades() { return this.#disabledRealGrades }

            /**
             * Array of the enabled simulated {@link Grade}s in ***this*** {@link Module}. 
             * @readonly
             */
            get enabledSimGrades() { return this.#enabledSimGrades }

            /**
             * Array of the disabled simulated {@link Grade}s in ***this*** {@link Module}. 
             * @readonly
             */
            get disabledSimGrades() { return this.#disabledSimGrades }

            /**
             * Total of the coefficients of all the {@link Subject}s in ***this*** {@link Module}. 
             * @readonly
             */
            get totalCoefSubjects() { return this.#totalCoefSubjects }

            /**
             * Total of the coefficients of all the {@link Subject}s that don't have any {@link Grade}s in ***this*** {@link Module}. 
             * @readonly
             */
            get totalCoefSubjectsNoGrade() { return this.#totalCoefSubjectsNoGrade }

            /**
             * Total of the coefficients of all the {@link Subject}s that don't have any enabled {@link Grade}s in ***this*** {@link Module}. 
             * @readonly
             */
            get totalCoefSubjectsNoEnabledGrade() { return this.#totalCoefSubjectsNoEnabledGrade }

            /**
             * Total of the coefficients of all the {@link Grade}s in ***this*** {@link Module}. 
             * @readonly
             */
            get totalCoefGrades() { return this.#totalCoefGrades }

            /**
             * Total of the coefficients of all the real {@link Grade}s in ***this*** {@link Module}. 
             * @readonly
             */
            get totalCoefRealGrades() { return this.#totalCoefRealGrades }

            /**
             * Total of the coefficients of all the simulated {@link Grade}s in ***this*** {@link Module}. 
             * @readonly
             */
            get totalCoefSimGrades() { return this.#totalCoefGrades && this.#totalCoefRealGrades ? (this.#totalCoefGrades - this.#totalCoefRealGrades) : undefined }

            /**
             * Total of the coefficients of all the enabled {@link Grade}s in ***this*** {@link Module}. 
             * @readonly
             */
            get totalCoefEnabledGrades() { return this.#totalCoefEnabledGrades }

            /**
             * Total of the coefficients of all the enabled real {@link Grade}s in ***this*** {@link Module}. 
             * @readonly
             */
            get totalCoefEnabledRealGrades() { return this.#totalCoefEnabledRealGrades }

            /**
             * Total of the coefficients of all the enabled simulated {@link Grade}s in ***this*** {@link Module}. 
             * @readonly
             */
            get totalCoefEnabledSimGrades() { return this.#totalCoefEnabledGrades && this.#totalCoefEnabledRealGrades ? (this.#totalCoefEnabledGrades - this.#totalCoefEnabledRealGrades) : undefined }

            /**
             * All the {@link Subject}s in ***this*** {@link Module} that have an average **no greater than 100**. 
             * @readonly
             */
            get subjectsBelow100() { return this.#subjectsBelow100; }

            /**
             * All the {@link Subject}s in ***this*** {@link Module} that have an average **strictly greater than 100**. 
             * @readonly
             */
            get subjectsAbove100() { return this.#subjectsAbove100; }

            /**
             * All the {@link Subject}s in ***this*** {@link Module} that have an average of their real grades only **no greater than 100**. 
             * @readonly
             */
            get subjectsReallyBelow100() { return this.#subjectsReallyBelow100; }

            /**
             * All the {@link Subject}s in ***this*** {@link Module} that have an average of their real grades only **strictly greater than 100**. 
             * @readonly
             */
            get subjectsReallyAbove100() { return this.#subjectsReallyAbove100; }

            /**
             * All the {@link Subject}s in ***this*** {@link Module} that don't have any {@link Grade}. 
             * @readonly
             */
            get subjectsNoGrade() { return this.#subjectsNoGrade; }

            /**
             * All the {@link Subject}s in ***this*** {@link Module} that don't have any enabled {@link Grade}. 
             * @readonly
             */
            get subjectsNoEnabledGrade() { return this.#subjectsNoEnabledGrade; }


        //#endregion — encapsulation —





        // MARK:                  — methods —
        //#region 





            // MARK: toString()
            /**
             * Gives the string representation of ***this*** {@link Module}, formatted as such:
             * ```
             * `${this.#semester}${Grade.gradePathSeparator}${this.#name}`
             * ```
             */
            toString() {
                return ""+ this.#semester +Grade.gradePathSeparator+ this.#name
            }



            // MARK: equals()
            /**
             * Checks whether the given `module` is the same as ***this*** {@link Module}.
             * 
             * @param {any} module
             * @returns {boolean}
             */
            equals(module) {
                if (!(module instanceof Module)) return false;

                if (true
                    && this.#name == module.#name
                    && this.#semester.equals(module.#semester)
                ) {
                    return true;
                }

                return false;
            }



            // MARK: static average()
            /**
             * Calculates the weighted average of the given {@link Module}.s.
             * 
             * @param  {...Module} modules The {@link Module}.s to calculate the weighted average from.
             */
            static average(...modules) {
                let avg = 0, totalModCoef = 0;

                for (const module of modules) {
                    if (!isNaN(module.#average)) {
                        avg += module.#average;
                        totalModCoef += 1;
                    }
                }

                return Math.round(100*avg/totalModCoef)/100;
            }



            // MARK: static classAverage()
            /**
             * Calculates the weighted class average of the given {@link Module}.s.
             * 
             * @param  {...Module} modules The {@link Module}.s to calculate the weighted class average from.
             */
            static classAverage(...modules) {
                let avg = 0, totalModCoef = 0;

                for (const module of modules) {
                    if (!isNaN(module.#classAvg)) {
                        avg += module.#classAvg;
                        totalModCoef += 1;
                    }
                }

                return Math.round(100*avg/totalModCoef)/100;
            }





            // MARK: getSubject()
            /**
             * Gets the given {@link Subject} (or the {@link Subject} whose name corresponds to the given string)
             * from ***this*** {@link Module}.
             * 
             * @param {Subject|string} subject The {@link Subject} (or its name) belonging to ***this*** {@link Module}.
             * 
             * @throws {Error} If the {@link Subject} doesn't exist in ***this*** {@link Module}.
             * @returns {Subject} The subject of ***this*** {@link Module}.
             */
            getSubject(subject) {
                for (const subj of Object.values(this.#subjects)) {
                    if (subject instanceof Subject && subject.equals(subj)) return subj;
                    else if (typeof subject === "string" && subject == subj.name) return subj;
                }

                throw new Error("Subject of name \""+ (subject instanceof Subject ? subject.name : subject) + "\" does not exists in the Module \""+this.toString()+"\".");
            }


            // MARK: getSubjects()
            /**
             * Gets the given {@link Subject} (or the {@link Subject} whose name corresponds to the given string)
             * from ***this*** {@link Module}.
             * 
             * @param {(Subject|string)[]} subjects The {@link Subject} (or its name) belonging to ***this*** {@link Module}.
             * 
             * @throws {Error} If the {@link Subject} doesn't exist in ***this*** {@link Module}.
             */
            getSubjects(...subjects) {
                /** @type {Object.<string, Subject>} */ const out = {};

                for (const subject of subjects) {
                    const subj = this.getSubject(subject);
                    out[subj.name] = subj;
                }

                return out;
            }



            // MARK: hasSubject()
            /**
             * Checks whether the given {@link Subject} (or the {@link Subject} whose name corresponds to the given string)
             * exists in ***this*** {@link Module}.
             * 
             * @param {Subject|string} subject The {@link Subject} (or its name) belonging to ***this*** {@link Module}.
             */
            hasSubject(subject) {
                try {
                    this.getSubject(subject);
                    return true;
                }
                catch(e) { return false; }
            }



            // MARK: hasSubjects()
            /**
             * Checks whether the given {@link Subject}s (or the {@link Subject}s whose name correspond to the given strings)
             * all exist in ***this*** {@link Module}.
             * 
             * @param {(Subject|string)[]} subjects The {@link Subject}s (or their name) belonging to ***this*** {@link Module}.
             */
            hasSubjects(subjects) {
                try {
                    this.getSubjects(...subjects);
                    return true;
                }
                catch(e) { return false; }
            }








            // MARK: addSubjects()
            /**
             * Adds {@link Subject}s (or their name) to ***this*** {@link Module}.
             * @param {Subject[]} subjects The {@link Subject}s (or their name) to add to ***this*** {@link Module}.
             *
             * @throws {Error} If trying to add a subject under a name that is already in use in ***this*** {@link Module}.
             * @returns {Module} ***this*** {@link Module}.
             */
            addSubjects(...subjects) {
                subjects = subjects.flat();


                for (const subject of subjects) {
                    if (this.hasSubject(subject)) {
                        throw new Error(
                            "This Module \""+this.toString()+"\" already has a Subject called \""+subject.name+"\"."
                            + (subjects.length > 1 ? " Throwing the process without adding ANY of the given Subjects." : "")
                        )
                    }
                }

                for (const subject of subjects) {
                    this.#subjects[subject.name] = subject;
                    this.#semester.subjects[subject.name] = subject;
                }

                return this;
            }



            // MARK: removeSubjects()
            /**
             * Removes {@link Subject}s from ***this*** {@link Module}.
             * @param {(Subject|string)[]} subjects The {@link Subject}s (or their name) to remove from ***this*** {@link Module}.
             *
             * @throws {Error} If trying to remove a subject that can't be found in ***this*** {@link Module}.
             * @returns {Module} ***this*** {@link Module}.
             */
            removeSubjects(...subjects) {
                subjects = subjects.flat();


                for (const subject of subjects) {
                    if (!this.hasSubject(subject)) {
                        throw new Error(
                            "This Module \""+this.#name+"\" does not have a Subject called \""+(subject instanceof Subject ? subject.name : subject)+"\"."
                            + (subjects.length > 1 ? " Throwing the process without removing ANY of the given Subjects." : "")
                        )
                    }
                }

                for (const subject of subjects) {
                    const name = subject instanceof Subject ? subject.name : subject;
                    delete this.#subjects[name];
                }

                return this;
            }






            // MARK: computeStats()
            /**
             * Computes the total coefficients, the average and the class average of ***this*** {@link Module}.
             * @param {boolean|string|Subject|(string|Subject)[]} [computeSubjects=true] 
             * `true` if the stats of the {@link Subject}s of ***this*** {@link Semester} has to be computed **before** computing ***this*** {@link Semester}'s stats, `false` otherwise. 
             * If you give a string or a Subject, only the specified Subject will be updated as well. 
             * You may give an array of strings and/or Subjects to update the stats of multiple Subjects as well.
             * *`true` by default.*
             */
            computeStats(computeSubjects=true) {
                //#region
                let
                    /** @type {Grade[]} */      grades                          = [],
                    /** @type {Grade[]} */      realGrades                      = [],
                    /** @type {Grade[]} */      simGrades                       = [],
                    /** @type {Grade[]} */      enabledRealGrades               = [],
                    /** @type {Grade[]} */      disabledRealGrades              = [],
                    /** @type {Grade[]} */      enabledSimGrades                = [],
                    /** @type {Grade[]} */      disabledSimGrades               = [],

                    /** @type {number} */       totalCoefSubjects               = 0,
                    /** @type {number} */       totalCoefSubjectsNoGrade        = 0,
                    /** @type {number} */       totalCoefSubjectsNoEnabledGrade = 0,

                    /** @type {number} */       totalCoefGrades                 = 0,
                    /** @type {number} */       totalCoefRealGrades             = 0,
                    /** @type {number} */       totalCoefEnabledGrades          = 0,
                    /** @type {number} */       totalCoefEnabledRealGrades      = 0,

                    /** @type {Subject[]} */    subjectsBelow100                = [],
                    /** @type {Subject[]} */    subjectsAbove100                = [],
                    /** @type {Subject[]} */    subjectsReallyBelow100          = [],
                    /** @type {Subject[]} */    subjectsReallyAbove100          = [],
                    /** @type {Subject[]} */    subjectsNoEnabledGrade          = [],
                    /** @type {Subject[]} */    subjectsNoGrade                 = []
                ;
                //#endregion

                // Pre-emptively compute all the subjects' stats
                if (computeSubjects === true) Object.values(this.#subjects).forEach(subject => { subject.computeStats(); })
                else if (typeof computeSubjects === "string" || computeSubjects instanceof Subject) this.getSubject(computeSubjects).computeStats();
                else if (Array.isArray(computeSubjects)) Object.values(this.getSubjects(...computeSubjects)).forEach(subject => { subject.computeStats() })

                for (const subject of Object.values(this.#subjects)) {
                    const nbGrades = subject.grades.length;

                    grades              .push(...subject.grades);
                    realGrades          .push(...subject.realGrades);
                    simGrades           .push(...subject.simGrades);
                    enabledRealGrades   .push(...subject.enabledRealGrades);
                    disabledRealGrades  .push(...subject.disabledRealGrades);
                    enabledSimGrades    .push(...subject.enabledSimGrades);
                    disabledSimGrades   .push(...subject.disabledSimGrades);

                    totalCoefSubjects           += subject.coef;

                    if (nbGrades == 0 || nbGrades == subject.disabledGrades.length) {
                        if (nbGrades == 0) {
                            totalCoefSubjectsNoGrade += subject.coef;
                            subjectsNoGrade.push(subject);
                        }

                        if (nbGrades == subject.disabledGrades.length) {
                            totalCoefSubjectsNoEnabledGrade += subject.coef;
                            subjectsNoEnabledGrade.push(subject);
                        }
                    }
                    else {
                        if (subject.totalCoefGrades)
                        if      (subject.totalCoefGrades < 100) subjectsBelow100.push(subject);
                        else if (subject.totalCoefGrades > 100) subjectsAbove100.push(subject);

                        if      (subject.totalCoefRealGrades < 100) subjectsReallyBelow100.push(subject);
                        else if (subject.totalCoefRealGrades > 100) subjectsReallyAbove100.push(subject);
                    }



                    totalCoefGrades             += subject.totalCoefGrades ? subject.totalCoefGrades : 0;
                    totalCoefRealGrades         += subject.totalCoefRealGrades ? subject.totalCoefRealGrades : 0;
                    totalCoefEnabledGrades      += subject.totalCoefEnabledGrades ? subject.totalCoefEnabledGrades : 0;
                    totalCoefEnabledRealGrades  += subject.totalCoefEnabledRealGrades ? subject.totalCoefEnabledRealGrades : 0;
                }

                const nbSubjects = Object.keys(this.#subjects).length;

                this.#grades                            = grades;
                this.#realGrades                        = realGrades;
                this.#simGrades                         = simGrades;
                this.#enabledRealGrades                 = enabledRealGrades;
                this.#disabledRealGrades                = disabledRealGrades;
                this.#enabledSimGrades                  = enabledSimGrades;
                this.#disabledSimGrades                 = disabledSimGrades;

                this.#totalCoefSubjects                 = totalCoefSubjects;
                this.#totalCoefSubjectsNoGrade          = totalCoefSubjectsNoGrade;
                this.#totalCoefSubjectsNoEnabledGrade   = totalCoefSubjectsNoEnabledGrade;

                this.#totalCoefGrades                   = Math.round(totalCoefGrades/nbSubjects);
                this.#totalCoefRealGrades               = Math.round(totalCoefRealGrades/nbSubjects);
                this.#totalCoefEnabledGrades            = Math.round(totalCoefEnabledGrades/nbSubjects);
                this.#totalCoefEnabledRealGrades        = Math.round(totalCoefEnabledRealGrades/nbSubjects);

                this.#subjectsBelow100                  = subjectsBelow100;
                this.#subjectsAbove100                  = subjectsAbove100;
                this.#subjectsReallyBelow100            = subjectsReallyBelow100;
                this.#subjectsReallyAbove100            = subjectsReallyAbove100;
                this.#subjectsNoEnabledGrade            = subjectsNoEnabledGrade;
                this.#subjectsNoGrade                   = subjectsNoGrade;

                this.#average    = Subject.average(...Object.values(this.subjects));
                this.#classAvg   = Subject.classAverage(...Object.values(this.subjects));

                return this;
            }



            // MARK: updateUpHierarchyStats()
            /**
             * Updates the statistics of ***this*** {@link Module}, as well as that of the whole hierarchy above it (for instance, its {@link Semester}).
             */
            updateUpHierarchyStats() {
                this.#semester.computeStats(this)
            }

        //#endregion — methods —







        // MARK: _________________________________________

    }
    /** @type {any} */ (globalThis).Module = Module;


    // MARK: ———            SEMESTER           ———
    /**
     * Class representing a semester.
     * 
     * It has infomations on its number, its modules, ... along with various statistics.
     */
    class Semester {





        // MARK:                  — properties —
        //#region 


            /**
             * Number of ***this*** {@link Semester}. 
             * @type {number}
             */
            #number;

            /**
             * Average of the user for ***this*** {@link Semester}, a positive float number no greater than 100, as a %.
             * @type {number}
             */
            #average = NaN;

            /**
             * Average of the class for ***this*** {@link Semester}, a positive float number no greater than 100, as a %.
             * @type {number}
             */
            #classAvg = NaN;



            /**
             * Object of all the {@link Module}s in ***this*** {@link Semester}, with the {@link Module}'s name as key and the {@link Module} itself as value. 
             * @type {Object.<string, Module>}
             */
            #modules = {};


            /**
             * The unclassified {@link Module} of ***this*** {@link Semester}. 
             * @type {Module}
             * @readonly
             */
            #unclassifiedModule;




            /**
             * Array of all the {@link Modules}s in ***this*** {@link Semester}. 
             * @type {Object.<string, Module>}
             */
            #modulesNoEnabledGrade = {};

            /**
             * Array of the {@link Modules}s in ***this*** {@link Semester}. 
             * @type {Object.<string, Module>}
             */
            #modulesNoGrade = {};



            /**
             * Array of the {@link Subject}s in ***this*** {@link Semester}. 
             * @type {Object.<string, Subject>}
             */
            #subjects = {};

            /**
             * Total of the coefficients of all the {@link Subject}s in ***this*** {@link Semester}. 
             * @type {number}
             */
            #totalCoefSubjects = NaN;

            /**
             * Total of the coefficients of all the {@link Subject}s that don't have any {@link Grade}s in ***this*** {@link Semester}. 
             * @type {number}
             */
            #totalCoefSubjectsNoGrade = NaN;

            /**
             * Total of the coefficients of all the {@link Subject}s that don't have any enabled {@link Grade}s in ***this*** {@link Semester}. 
             * @type {number}
             */
            #totalCoefSubjectsNoEnabledGrade = NaN;




            /**
             * Array of the {@link Grade}s in ***this*** {@link Semester}. 
             * @type {Grade[]}
             */
            #grades = [];


            /**
             * Array of the simulated {@link Grade}s in ***this*** {@link Semester}. 
             * @type {Grade[]}
             */
            #simGrades = [];

            /**
             * Array of the disabled real {@link Grade}s in ***this*** {@link Semester}. 
             * @type {Grade[]}
             */
            #disabledRealGrades = [];

            /**
             * Array of the disabled simulated {@link Grade}s in ***this*** {@link Semester}. 
             * @type {Grade[]}
             */
            #disabledSimGrades = [];



            /**
             * Total of the coefficients of all the {@link Grade}s in ***this*** {@link Semester}. 
             * @type {number}
             */
            #totalCoefGrades = NaN;

            /**
             * Total of the coefficients of all the real {@link Grade}s in ***this*** {@link Semester}. 
             * @type {number}
             */
            #totalCoefRealGrades = NaN;

            /**
             * Total of the coefficients of all the enabled {@link Grade}s in ***this*** {@link Semester}. 
             * @type {number}
             */
            #totalCoefEnabledGrades = NaN;

            /**
             * Total of the coefficients of all the enabled real {@link Grade}s in ***this*** {@link Semester}. 
             * @type {number}
             */
            #totalCoefEnabledRealGrades = NaN;



            /**
             * The {@link SemesterCard} corresponding to ***this*** {@link Semester}. 
             * @type {SemesterCard}
             * @readonly
             */
            #semesterCard;


        //#endregion — properties —





        // MARK:                 — constructor —
        /**
         * Constructs an object of class {@link Semester} from its given number.
         * Automatically creates its associated {@link SemesterCard}, along with its unclassified {@link Module}.
         *
         * @param {number|string} number
         */
        constructor(number) {
            this.#number = typeof number === "string" ? parseInt(number) : number;

            this.#unclassifiedModule = new Module(Module.unclassified, this);

            this.#semesterCard = new SemesterCard(this);
        }


        // MARK:               — encapsulation —
        //#region 


            /** Number of ***this*** {@link Semester}. */
            get number()      { return this.#number }
            set number(value) { this.#number = Number(value); }


            /** Average of the user for ***this*** {@link Semester}, a positive float number no greater than 100, as a %. @readonly */
            get average()   { return this.#average }

            /** Average of the class for ***this*** {@link Semester}, a positive float number no greater than 100, as a %. @readonly */
            get classAvg()  { return this.#classAvg }



            /** Object of the {@link Module}s in ***this*** {@link Semester}, with the {@link Module}'s name as key and the {@link Module} as value. @readonly */
            get modules()  { return this.#modules }

            /** The unclassified {@link Module} of ***this*** {@link Semester}. @readonly */
            get unclassifiedModule()  { return this.#unclassifiedModule }


            /** Array of the {@link Grade}s in ***this*** {@link Semester}. @readonly */
            get grades()    { return this.#grades }

            /** Array of the {@link Subject}s in ***this*** {@link Semester}. @readonly */
            get subjects()    { return this.#subjects }

            /** Array of the simulated {@link Grade}s in ***this*** {@link Semester}. @readonly */
            get simGrades() { return this.#simGrades }

            /** Array of the disabled real {@link Grade}s in ***this*** {@link Semester}. @readonly */
            get disabledRealGrades() { return this.#disabledRealGrades }

            /** Array of the disabled simulated {@link Grade}s in ***this*** {@link Semester}. @readonly */
            get disabledSimGrades() { return this.#disabledSimGrades }

            /** Total of the coefficients of all the {@link Subject}s in ***this*** {@link Semester}. @readonly */
            get totalCoefSubjects() { return this.#totalCoefSubjects }

            /** Total of the coefficients of all the {@link Subject}s that don't have any {@link Grade}s in ***this*** {@link Semester}. @readonly */
            get totalCoefSubjectsNoGrade() { return this.#totalCoefSubjectsNoGrade }

            /** Total of the coefficients of all the {@link Subject}s that don't have any enabled {@link Grade}s in ***this*** {@link Semester}. @readonly */
            get totalCoefSubjectsNoEnabledGrade() { return this.#totalCoefSubjectsNoEnabledGrade }

            /** Total of the coefficients of all the {@link Grade}s in ***this*** {@link Semester}. @readonly */
            get totalCoefGrades() { return this.#totalCoefGrades }

            /** Total of the coefficients of all the real {@link Grade}s in ***this*** {@link Semester}. @readonly */
            get totalCoefRealGrades() { return this.#totalCoefRealGrades }

            /** Total of the coefficients of all the simulated {@link Grade}s in ***this*** {@link Semester}. @readonly */
            get totalCoefSimGrades() { return this.#totalCoefGrades - this.#totalCoefRealGrades }

            /** Total of the coefficients of all the enabled {@link Grade}s in ***this*** {@link Semester}. @readonly */
            get totalCoefEnabledGrades() { return this.#totalCoefEnabledGrades }

            /** Total of the coefficients of all the enabled real {@link Grade}s in ***this*** {@link Semester}. @readonly */
            get totalCoefEnabledRealGrades() { return this.#totalCoefEnabledRealGrades }

            /** Total of the coefficients of all the enabled simulated {@link Grade}s in ***this*** {@link Semester}. @readonly */
            get totalCoefEnabledSimGrades() { return this.#totalCoefEnabledGrades - this.#totalCoefEnabledRealGrades }



        //#endregion — encapsulation —





        // MARK:                   — methods —
        //#region 




            // MARK: toString()
            /**
             * Gives the string representation of ***this*** {@link Semester}, formatted as such:
             * ```
             * `${this.#number}`
             * ```
             */
            toString() { return this.#number }





            // MARK: equals()
            /**
             * Checks whether the given `semester` can be identified as the same as ***this*** {@link Semester}.
             *
             * @param {any} semester The {@link Semester} to compare against ***this*** {@link Semester}.
             */
            equals(semester) {
                if (!(semester instanceof Semester)) {
                    return false;
                }

                if (this.#number == semester.#number) {
                    return true;
                }

                return false;
            }



            // MARK: static average()
            /**
             * Calculates the weighted average of the given {@link Semester}.s.
             * 
             * @param  {...Semester} semesters The {@link Semester}.s to calculate the weighted average of.
             */
            static average(...semesters) {
                let avg = 0, totalSemCoef = 0;

                for (const semester of semesters) {
                    if (semester && !isNaN(semester.#average)) {
                        avg += semester.#average
                        totalSemCoef += 1;
                    }
                }

                return Math.round(100*avg/totalSemCoef)/100 || NaN;
            }



            // MARK: static classAverage()
            /**
             * Calculates the weighted class average of the given {@link Semester}.s.
             * 
             * @param  {...Semester} semesters The {@link Semester}.s to calculate the weighted class average of.
             */
            static classAverage(...semesters) {
                let avg = 0, totalSemCoef = 0;

                for (const semester of semesters) {
                    if (semester && !isNaN(semester.#classAvg)) {
                        avg += semester.#classAvg
                        totalSemCoef += 1;
                    }
                }

                return Math.round(100*avg/totalSemCoef)/100 || NaN;
            }




            // MARK: getModule()
            /**
             * Gets the {@link Module} of ***this*** {@link Semester} corresponding to the given `module`.
             * 
             * @param {Module|string} module The {@link Module} (or its name) to get from ***this*** {@link Semester}.
             * 
             * @throws {Error} If the given {@link Module} (or its name) doesn't correspond to any of the {@link Module}s of ***this*** {@link Semester}.
             */
            getModule(module) {
                for (const mod of Object.values(this.#modules)) {
                    if (module instanceof Module && module.equals(mod)) return mod;
                    else if (typeof module === "string" && module == mod.name) return mod;
                }

                throw new Error("Module of name \""+ (module instanceof Module ? module.name : module) + "\" does not exist in the Semester n°"+this.#number+".");
            }


            // MARK: getModules()
            /**
             * Gets the {@link Module}.s of ***this*** {@link Semester} corresponding to the given `modules`.
             * 
             * @param {(Module|string)[]} modules The {@link Module}.s (or its/their name) to get from ***this*** {@link Semester}.
             * 
             * @throws {Error} If at least on of the given {@link Module}.s (or its name) doesn't correspond to any of the {@link Module}s of ***this*** {@link Semester}.
             */
            getModules(...modules) {
                const out = [];
                for (const module of modules) { out.push(this.getModule(module)) }
                return out;
            }


            // MARK: hasModule()
            /**
             * Checks whether the given `module` exists in ***this*** {@link Semester}.
             * 
             * @param {Module|string} module The {@link Module} (or its name) that should exist in ***this*** {@link Semester}.
             */
            hasModule(module) {
                try {
                    this.getModule(module);
                    return true;
                }
                catch(e) { return false; }
            }


            // MARK: hasModules()
            /**
             * Checks whether the given `modules` exist in ***this*** {@link Semester}.
             * 
             * @param {(Module|string)[]} modules The {@link Module}.s (or its/their name) that should exist in ***this*** {@link Semester}.
             */
            hasModules(modules) {
                try {
                    this.getModules(...modules);
                    return true;
                }
                catch(e) { return false; }
            }


            // MARK: addModules()
            /**
             * Adds the {@link Module}.s to ***this*** {@link Semester}.
             * 
             * @param {Module[]} modules The {@link Module}.s to add to ***this*** {@link Semester}.
             *
             * @throws {Error} If the {@link Module} (or at least one of them) that is/are trying to be created has the same name as a {@link Module} that already exists in ***this*** {@link Semester}.
             * @returns {Semester} ***This*** {@link Semester}.
             */
            addModules(...modules) {
                modules = modules.flat();

                for (const module of modules) {
                    if (this.hasModule(module)) {
                        throw new Error(
                            "This Semester \""+this.#number+"\" already has a Module called \""+module.name+"\"."
                            + (modules.length > 1 ? " Aborting the process without adding any of the given Modules." : "")
                        )
                    }
                }

                for (const module of modules) {
                    this.#modules[module.name] = module;
                }

                return this;
            }


            // MARK: removeModules()
            /**
             * Removes the {@link Module}.s from ***this*** {@link Semester}.
             * 
             * @param {(Module|string)[]} modules The {@link Module}.s (or its/their name) to remove from ***this*** {@link Semester}.
             *
             * @throws {Error} If the {@link Module} (or at least one of them) that is/are trying to be removed doesn't/don't exist in ***this*** {@link Semester}, or is actually the unclassified {@link Module} of ***this*** {@link Semester}.
             * @returns {Object.<string, Module>} The {@link Module}s removed from ***this*** {@link Semester}.
             */
            removeModules(...modules) {
                modules = modules.flat();
                /** @type {Object.<string, Module>} */ let out = {};

                for (const module of modules) {
                    if (!this.hasModule(module)) {
                        throw new Error(
                            "This Semester \""+this.#number+"\" does not have a Module called \""+(module instanceof Module ? module.name : module)+"\"."
                            + (modules.length > 1 ? " Aborting the process without removing any of the given Modules." : "")
                        )
                    }
                    if (module === this.#unclassifiedModule || module === Module.unclassified) {
                        throw new Error(
                            "Removing the \""+Module.unclassified+"\" Module is strictly forbidden."
                            + (modules.length > 1 ? " Aborting the process without removing any of the given Modules." : "")
                        )
                    }
                }

                for (const module of modules) {
                    const name = module instanceof Module ? module.name : module;
                    out[name] = this.#modules[name];

                    delete this.#modules[name];
                }

                return out;
            }




            // MARK: getSubject()
            /**
             * Gets the {@link Subject} of ***this*** {@link Semester} that corresponds to the given `subject` (inside the given `module` if given).
             * 
             * @param {Subject|string} subject The {@link Subject} (or its name) to get from ***this*** {@link Semester}.
             * @param {Module|string} [module] The {@link Module} (or its name) the desired {@link Subject} (or its name) should belong to.
             * 
             * @throws {Error} If the given {@link Subject} (or its name) doesn't exist in ***this*** {@link Semester}, or in the given {@link Module} (or its name), or if the given {@link Module} (or its name) doesn't exist in ***this*** {@link Semester}.
             * @returns {Subject} The {@link Subject} corresponding to the parameters given.
             */
            getSubject(subject, module=undefined) {
                if (module instanceof Module)   return module.getSubject(subject);
                if (module !== undefined)       return this.getModule(module).getSubject(subject);

                for (const subjName in this.#subjects) {
                    const subj = this.#subjects[subjName];

                    if (subject instanceof Subject) if (subject.equals(subj)) return subj;
                    if (typeof subject == "string") if (subject == subj.name) return subj;
                }

                throw new Error("Subject of name "+(subject instanceof Subject ? subject.name : subject)+"does not exist in the Semester n°"+this.#number+".")
            }


            // MARK: hasSubject()
            /**
             * Checks whether a {@link Subject} of ***this*** {@link Semester} corresponds to the given `subject` (inside the given `module` if given).
             * 
             * @param {Subject|string} subject The {@link Subject} (or its name) to check in ***this*** {@link Semester}.
             * @param {Module|string} [module] The {@link Module} (or its name) the {@link Subject} to verify (or its name) should belong to.
             * 
             * @returns {boolean} `true` if a {@link Subject} of ***this*** {@link Semester} corresponding to the parameters given can be found. `false` otherwise.
             */
            hasSubject(subject, module=undefined) {
                try {
                    this.getSubject(subject, module);
                    return true;
                }
                catch(e) { return false; }
            }






            // MARK: computeStats()
            /**
             * Computes the total coefficients, the average and the class average of ***this*** {@link Semester}.
             * @param {boolean|string|Module|(string|Module)[]} [computeModules=true] 
             * `true` if the stats of the {@link Module}s of ***this*** {@link Semester} has to be computed **before** computing ***this*** {@link Semester}'s stats, `false` otherwise. 
             * If you give a string or a Module, only the specified Module will be updated as well. 
             * You may give an array of strings and/or Modules to update the stats of multiple Modules as well.
             * @param {boolean|string|Subject|(string|Subject)[]} [computeSubjects=true]
             * `true` if the stats of the {@link Subject}s of ***this*** {@link Semester} has to be computed **before** computing ***this*** {@link Semester}'s stats, `false` otherwise. 
             * If you give a string or a Subject, only the specified Subject will be updated as well. 
             * You may give an array of strings and/or Subjects to update the stats of multiple Subjects as well.
             */
            computeStats(computeModules=true, computeSubjects=true) {
                //#region
                let
                    /** @type {Object.<string, Subject>} Keys are the name of the corresponding Subject value. */ subjectsBelow100          = {},
                    /** @type {Object.<string, Subject>} Keys are the name of the corresponding Subject value. */ subjectsAbove100          = {},
                    /** @type {Object.<string, Subject>} Keys are the name of the corresponding Subject value. */ subjectsReallyBelow100    = {},
                    /** @type {Object.<string, Subject>} Keys are the name of the corresponding Subject value. */ subjectsReallyAbove100    = {},
                    /** @type {Object.<string, Subject>} Keys are the name of the corresponding Subject value. */ subjectsNoEnabledGrade    = {},
                    /** @type {Object.<string, Subject>} Keys are the name of the corresponding Subject value. */ subjectsNoGrade           = {},

                    /** @type {number} */ totalCoefSubjects                 = 0,
                    /** @type {number} */ totalCoefSubjectsNoGrade          = 0,
                    /** @type {number} */ totalCoefSubjectsNoEnabledGrade   = 0,

                    /** @type {number} */ totalCoefGrades                   = 0,
                    /** @type {number} */ totalCoefRealGrades               = 0,
                    /** @type {number} */ totalCoefEnabledGrades            = 0,
                    /** @type {number} */ totalCoefEnabledRealGrades        = 0,

                    /** @type {Grade[]} */ grades               = [],
                    /** @type {Grade[]} */ simGrades            = [],
                    /** @type {Grade[]} */ disabledRealGrades   = [],
                    /** @type {Grade[]} */ disabledSimGrades    = []
                ;
                //#endregion

                // Pre-emptively compute all the modules' stats
                if (computeModules === true) Object.values(this.#modules).forEach(module => { module.computeStats(computeSubjects); })
                else if (typeof computeModules === "string" || computeModules instanceof Module) this.getModule(computeModules).computeStats(computeSubjects);
                else if (Array.isArray(computeModules)) this.getModules(...computeModules).forEach(module => { module.computeStats(computeSubjects) })

                for (const module of Object.values(this.#modules || {})) {

                    for (const subject of Object.values(module.subjects || {})) {

                        this.#subjects[subject.name] = subject;

                        grades              .push(...subject.grades);
                        simGrades           .push(...subject.simGrades);
                        disabledRealGrades  .push(...subject.disabledRealGrades);
                        disabledSimGrades   .push(...subject.disabledSimGrades);

                        totalCoefSubjects           += subject.coef;
                        if (subject.grades.length == 0) {
                            totalCoefSubjectsNoGrade    += subject.coef;
                            subjectsNoGrade[subject.name] = subject;
                        }
                        if (subject.enabledGrades.length == 0) {
                            totalCoefSubjectsNoEnabledGrade += subject.coef;
                            subjectsNoEnabledGrade[subject.name] = subject;
                        }

                        totalCoefGrades             += subject.totalCoefGrades;
                        totalCoefRealGrades         += subject.totalCoefRealGrades;
                        totalCoefEnabledGrades      += subject.totalCoefEnabledGrades;
                        totalCoefEnabledRealGrades  += subject.totalCoefEnabledRealGrades;

                        if      (subject.totalCoefGrades < 100) subjectsBelow100[subject.name] = subject;
                        else if (subject.totalCoefGrades > 100) subjectsAbove100[subject.name] = subject;

                        if      (subject.totalCoefRealGrades < 100) subjectsReallyBelow100[subject.name] = subject;
                        else if (subject.totalCoefRealGrades > 100) subjectsReallyAbove100[subject.name] = subject;

                    }

                }

                const nbSubjects = Object.keys(this.#subjects).length;

                this.#grades             = grades;
                this.#simGrades          = simGrades;
                this.#disabledRealGrades = disabledRealGrades;
                this.#disabledSimGrades  = disabledSimGrades;

                this.#totalCoefSubjects                 = Math.round(totalCoefSubjects/nbSubjects);
                this.#totalCoefSubjectsNoGrade          = Math.round(totalCoefSubjectsNoGrade/nbSubjects);
                this.#totalCoefSubjectsNoEnabledGrade   = Math.round(totalCoefSubjectsNoEnabledGrade/nbSubjects);
                this.#totalCoefGrades                   = Math.round(totalCoefGrades/nbSubjects);
                this.#totalCoefRealGrades               = Math.round(totalCoefRealGrades/nbSubjects);
                this.#totalCoefEnabledGrades            = Math.round(totalCoefEnabledGrades/nbSubjects);
                this.#totalCoefEnabledRealGrades        = Math.round(totalCoefEnabledRealGrades/nbSubjects);

                this.#average    = Module.average(...Object.values(this.modules));
                this.#classAvg   = Module.classAverage(...Object.values(this.modules));

                return this;
            }

        //#endregion — methods —





        // MARK: _________________________________________

    }
    /** @type {any} */ (globalThis).Semester = Semester;












    //MARK: _________________________________________
    ;

    // MARK: ——LANGUAGESENSITIVEOBJECT ——
    /**
     * Class representing something (of type {@link T}) that depends on the {@link Language} of the integration.
     * 
     * After creating a object of class {@link LanguageSensitiveObject}, its content can be accessed/modified by using its {@link LanguageSensitiveObject.content} encapsulated property, 
     * to automatically return the value of type {@link T} attributed to the currently set {@link Language}.
     * 
     * @template T The type of the content that depends on the language.
     */
    class LanguageSensitiveObject {


        // MARK:                  — properties —
        //#region 

            /**
             * The content that depends on the {@link Language}.
             * @type {{ [lang in Language]: T }}
             */
            languageSensitiveContent;

        //#endregion 


        // MARK:                 — constructor —
        /**
         * Builds a {@link LanguageSensitiveObject}.
         * 
         * @param {{ [lang in Language]: T }} languageSensitiveContent 
         */
        constructor(languageSensitiveContent) {
            this.languageSensitiveContent = languageSensitiveContent;
        }


        // MARK:               — encapsulation —
        //#region 

            /**
             * Anything that is stored as content that depends on the currently set {@link Language}.
             */
            get content() {
                return this.languageSensitiveContent[ECAMDashboard.lang]
            }
            set content(value) {
                this.languageSensitiveContent[ECAMDashboard.lang] = value
            }

        //#endregion 




        // MARK:                   — methods —
        //#region 




            // MARK: toString()
            /**
             * Gives the string representation of ***this*** {@link LanguageSensitiveObject}. A stringified version of ***this*** {@link LanguageSensitiveObject}.
             */
            toString() {
                return JSON.stringify({
                    languageSensitiveContent: this.languageSensitiveContent
                })
            }

        //#endregion 





        // MARK: _________________________________________
    }
    /** @type {any} */ (globalThis).LanguageSensitiveObject = LanguageSensitiveObject;




    // MARK: ———             SETTING             ———
    /** 
     * Class representing a single setting modifiable by the user.
     * 
     * @template {string|number|boolean} T The type of the value and default value that the setting holds.
     */
    class Setting {




        // MARK:                  — properties —
        //#region 

            /** 
             * Name of ***this*** {@link Setting}, that will be shown to the user when opening the settings modal/window. 
             * @type {LanguageSensitiveObject<string>|string}
             * @readonly
             */
            #name = "???";

            /** 
             * Description of ***this*** {@link Setting}, that will be shown to the user when opening the settings modal/window. 
             * @type {LanguageSensitiveObject<string>|string|undefined}
             * @readonly
             */
            #desc = undefined;

            /** 
             * Additional information about ***this*** {@link Setting}, that will be shown to the user when opening the settings modal/window. 
             * @type {LanguageSensitiveObject<string>|string|undefined}
             * @readonly
             */
            #info = undefined;

            /** 
             * Value of ***this*** {@link Setting}. 
             * @type {T}
             */
            #value;

            /** 
             * Default value of ***this*** {@link Setting}. 
             * @type {T}
             * @readonly
             */
            #defaultValue;

            /** 
             * Type of the value of ***this*** {@link Setting}. 
             * @type {"boolean"|"number"|"string"}
             * @readonly
             */
            #valueType;

            /** 
             * Action that is performed whenever ***this*** {@link Setting} changes value.
             * @type {(arg0: T) => any}
             */
            action = function() {};

            /** 
             * {@link Setting}s which ***this*** {@link Setting} depends on. 
             * @type {({setting: Setting<*>, condition: { type: "equal"|"higher"|"lower"|"match", value: boolean|number|string }})[]} 
             * @readonly 
             */
            parents = [];

            /** 
             * {@link Setting}s which depends on ***this*** {@link Setting}. 
             * @type {({setting: Setting<*>, condition: { type: "equal"|"higher"|"lower"|"match", value: boolean|number|string }})[]} 
             * @readonly 
             */
            children = [];

        //#endregion 




        // MARK:                 — constructor —
        /**
         * Builds a {@link Setting}.
         * 
         * @param {T} [value=true] Defines the value AND the default value of ***this*** {@link Setting}, while defining the T-type of ***this*** instance of {@link Setting}. Defaults to true, giving ***this*** instance of {@link Setting} the T-type `boolean`.
         * @param {LanguageSensitiveObject<string>|string} [name="???"] Name of ***this*** {@link Setting} (i.e. its title), that will be shown to the user when opening the settings modal/window.
         * @param {LanguageSensitiveObject<string>|string} [desc]       Description of ***this*** {@link Setting}, that will be shown to the user when opening the settings modal/window.
         * @param {LanguageSensitiveObject<string>|string} [info]       Additional information on ***this*** {@link Setting}, that will be shown to the user when opening the settings modal/window.
         * @param {(arg0: T) => any} [action] Action that is performed whenever ***this*** {@link Setting} changes value. Pass a function and not an arrow function if you have any need `this` to be ***this*** {@link Setting}.
         * @param {({setting: Setting<*>, condition: { type: "equal"|"higher"|"lower"|"match", value: boolean|number|string }})[]} [parents=[]]   
         * @param {({setting: Setting<*>, condition: { type: "equal"|"higher"|"lower"|"match", value: boolean|number|string }})[]} [children=[]]  
         */
        constructor(value = /** @type {T} */ (/** @type {boolean} */ (true)), name="???", desc=undefined, info=undefined, action=()=>{}, parents=[], children=[]) {
            this.#name = name;
            this.#value = value;
            this.#defaultValue = value;
            this.#valueType = typeof value === "number" ? "number" : (typeof value === "boolean" ? "boolean" : "string");
            this.#desc = desc;
            this.#info = info;
            this.action = action;

            this.children = children;
            this.parents = parents;
        }


        // MARK:               — encapsulation —
        //#region 


            /** 
             * Value of ***this*** {@link Setting}. 
             * The setter has an automatic cache save activated only after the {@link ECAMDashboard} is {@link ECAMDashboard.dashboardInitialized done initializing}. 
             */
            get value() {
                return this.#value
            }
            set value(value) {
                this.#value = value;
                this.action(value);
                if (ECAMDashboard.dashboardInitialized) ECAMDashboard.instance.cacheSettings();
            }

            /** Default value of ***this*** {@link Setting}. @readonly */
            get defaultValue() {
                return this.#defaultValue
            }

            /** Type of the value of ***this*** {@link Setting}. @readonly */
            get valueType() {
                return this.#valueType
            }

            /** Name of ***this*** {@link Setting} (i.e. its title), that will be shown to the user when opening the settings modal/window. @readonly */
            get name() {
                if (this.#name instanceof LanguageSensitiveObject) { return this.#name.content }
                else return this.#name
            }
            /** Description of ***this*** {@link Setting}, that will be shown to the user when opening the settings modal/window. @readonly */
            get desc() {
                return this.#desc
            }
            /** Additional info about ***this*** {@link Setting}, that will be shown to the user when opening the settings modal/window. @readonly */
            get info() {
                return this.#info
            }

        //#endregion 


        // MARK:                   — methods —
        //#region 



            // MARK: toString()
            /**
             * Gives the string representation of ***this*** {@link Setting}, formatted as:
             * ```
             * {
             *  name: 
             * }
             * ```
             */
            toString() {
                return JSON.stringify({
                    name: this.#name instanceof LanguageSensitiveObject ? { languageSensitiveContent: this.#name.languageSensitiveContent} : this.#name,
                    value: this.#value,
                    defaultValue: this.#defaultValue,
                    desc: this.#desc instanceof LanguageSensitiveObject ? { languageSensitiveContent: this.#desc.languageSensitiveContent} : this.#desc,
                    info: this.#info instanceof LanguageSensitiveObject ? { languageSensitiveContent: this.#info.languageSensitiveContent} : this.#info,
                })
            }



            // MARK: equals()
            /**
             * 
             * @param {Setting<*>} setting 
             */
            equals(setting) {
                return this.toString() === setting.toString()
            }



            isDefault() {
                return this.#value === this.#defaultValue
            }



            // MARK: restoreDefaultValue()
            restoreDefaultValue() {
                this.#value = this.#defaultValue
            }


        //#endregion 







        // MARK: _________________________________________

    }
    /** @type {any} */ (globalThis).Setting = Setting;


    // MARK: ———            SETTINGS            ———
    /**
     * Class representing all the settings modifiable by the user.
     */
    class Settings {




        // MARK:                  — properties —
        //#region 


            displayClassAvg = new Setting(true, 
                new LanguageSensitiveObject({
                    en: "Class average for modules and subjects",
                    fr: "Moyenne de classe de modules et matières",
                }), 
                new LanguageSensitiveObject({
                    en: "Display the class averages for subjects, modules and semesters",
                    fr: "Afficher les moyennes de classe pour les matières, modules et semestres",
                }), 
                new LanguageSensitiveObject({
                    en: "For students with high competitive spirit :D",
                    fr: "Pour les étudiants au fort esprit de compétition :D",
                }), 
            );

            totalCoefValuesEnabled = new Setting(true, 
                new LanguageSensitiveObject({
                    en: "Display total coefs",
                    fr: "Afficher les coefs totaux",
                }), 
                new LanguageSensitiveObject({
                    en: "Display the total coefficients for subject and module cards",
                    fr: "Afficher les coefficients totaux pour les cartes de matière et de module",
                }), 
                new LanguageSensitiveObject({
                    en: "The percentage.s showing up between the name of modules/subjects and their average",
                    fr: "Le.s pourcentage.s apparraissant entre le nom des modules/sujets et leur moyenne",
                }), 
            );

            totalCoefDebugTextsEnabled = new Setting(true, 
                new LanguageSensitiveObject({
                    en: "Display the helper texts",
                    fr: "Afficher les textes d'aide",
                }), 
                new LanguageSensitiveObject({
                    en: "Display the helper texts for subject and module cards",
                    fr: "Afficher les textes d'aide des cartes de sujet et de module",
                }), 
                new LanguageSensitiveObject({
                    en: "It simply corresponds to the texts describing the numbers of \"Total Subjects Coef\" and \"Total Grades Coef\"",
                    fr: "Il s'agit simplement des textes décrivant les nombres des \"Coef Total des Matières\" et \"Coef Total des Notes\"",
                }), 
            );

            blurEnabled = new Setting(true, 
                new LanguageSensitiveObject({
                    en: "Enable blur",
                    fr: "Activer le flou",
                }), 
                new LanguageSensitiveObject({
                    en: "Enable the blur that operates on the background of the windows (turned on by default because I find it nice :D)",
                    fr: "Activer le flou qui s'opère sur le fond des fenêtres (activé par défaut parce que je trouve ça joli :D)",
                }), 
                new LanguageSensitiveObject({
                    en: "Not recommended for low-end devices",
                    fr: "Non recommendé pour les appareils à basses performances",
                }), 
                () => {}
            );

            scrollHelpersEnabled = new Setting(true, 
                new LanguageSensitiveObject({
                    en: "Scroll helpers",
                    fr: "Aides au défilement",
                }), 
                new LanguageSensitiveObject({
                    en: "Enable the scroll helpers to follow the important elements on screen upon vertical changes. Disable it if you don't like these forced scrolls",
                    fr: "Activer l'aide au défilement pour suivre les éléments importants à l'écran lors de changements verticaux. Désactive-la si tu n'aimes pas avoir ces défilements forcés",
                }), 
                new LanguageSensitiveObject({
                    en: "Some actions (edit mode change, detailed/compact view mode change...) change the vertical position of some elements (i.e. module/subject cards), "
                        +"so this setting allows to scroll to keep the most important elements on screen"
                    ,
                    fr: "Certaines actions (changement de mode d'édition, changement vue détaillée/compacte...) font changer la position verticale de certains éléments "
                        +"(cartes de module/matière, entre autres), donc un défilement maintient certains éléments à l'écran"
                    ,
                }), 
            );


            gradeDenominator = new Setting(100,
                new LanguageSensitiveObject({
                    en: "Grade denominator",
                    fr: "Dénominateur des notes",
                }),
                new LanguageSensitiveObject({
                    en: "Controls the denominator of the grades displayed (i.e. over how much you want to display your grades: \".../20\", \".../10\", \".../9\"...).",
                    fr: "Controlle le dénominateur des notes affichées (entre autres sur combien tu veux afficher tes notes: \".../20\", \".../10\", \".../9\"...).",
                }),
                new LanguageSensitiveObject({
                    en: "If you set it to 100, a percentage will be displayed instead of \".../100\".",
                    fr: "Si tu mets 100, un pourcentage sera affiché au lieu de \".../100\".",
                }),
                (value) => { Grade.denominator = value; ECAMDashboard.render(); }
            );


            reverseOrderGradeValue = new Setting(false,
                new LanguageSensitiveObject({
                    en: "Reverse order grade value",
                    fr: "Ordre de la valeur des notes inversé",
                }),
                new LanguageSensitiveObject({
                    en: "Controls in what order the count of the grade is made: leave turned off to keep the count upward (0 < 1 < 2 < 3...), "
                        +"and turn on to make the cound downward, starting from 1 (1 > 2 > 3 > 4...)."
                    ,
                    fr: "Controlle l'ordre dans lequel les notes sont comptés : laisse désactivé pour guarder le compte croissant (0 < 1 < 2 < 3...), "
                        +"et active pour rendre le compte décroissant, en commançant par 1 (1 > 2 > 3 > 4...)."
                    ,
                }),
                undefined,
                (value) => { Grade.reverseOrderValue = value; ECAMDashboard.render(); }
            );

        //#endregion 


        // MARK:                 — constructor —
        /**
         * 
         * @param {{ [settingName:string]: boolean|string|number }} parsedSettings 
         */
        constructor(parsedSettings) {
            for (const settingName in this) {
                if (typeof parsedSettings?.[settingName] === /** @type {Setting<boolean|string|number>} */ (this[settingName]).valueType) {
                    /** @type {Setting<boolean|string|number>} */ (this[settingName]).value = parsedSettings[settingName];
                }
            }
        }



        // MARK:                   — methods —
        //#region 



            // MARK: toCacheString()
            /**
             * Gives a string to put in the user's cache, retaining only the {@link Setting}s that have been changed by the user.
             * 
             * In other words, builds a *stringified* *object* composed of *entries*, 
             * one for each {@link Setting} of ***this*** {@link Settings} that has a current value different from its default value, 
             * formed with the name of the said {@link Setting} as its *key* associated with its *value* being the current value of the same {@link Setting}.
             */
            toCacheString() {
                /** @type {Object.<string, string | number | boolean>} */
                const out = {};

                Object.entries(this).forEach((/** @type {[string, Setting<*>]} */ entry) => {
                    if (!entry[1].isDefault()) out[entry[0]] = entry[1].value
                });

                return JSON.stringify(out)
            }

        //#endregion 






        // MARK: _________________________________________

    }
    /** @type {any} */ (globalThis).Settings = Settings;





    // MARK: ———   KEYBOARDSHORTCUT   ———
    class KeyboardShortcut {



        // MARK:                  — properties —
        //#region 

            /** 
             * Key currently associated to ***this*** {@link KeyboardShortcut}.
             * @type {LanguageSensitiveObject<string>|string} 
             */
            #key = "";

            /** 
             * Current modifiers to be pressed along with the key associated to ***this*** {@link KeyboardShortcut}.
             * Each key takes as value:
             * - `true` when the modifier is required (i.e. "the modifier MUST be pressed"), 
             * - `false` when the modifier is not required (i.e. "whether the modifier is pressed, whatever"), and 
             * - `undefined` when the modifier is forbidden (i.e. "the modifier MUST NOT be pressed").
             * @type {{[modifier in KeyModifier]?: boolean}}
             */
            #modifiers = {};

            /** 
             * Key associated by default to ***this*** {@link KeyboardShortcut}.
             * @type {LanguageSensitiveObject<string>|string} 
             * @readonly
             */
            defaultKey;

            /** 
             * Modifiers to be pressed by default along with the key associated to ***this*** {@link KeyboardShortcut}.
             * Each key takes as value: 
             * - `true` when the modifier is required (i.e. "the modifier MUST be pressed"), 
             * - `false` when the modifier is not required (i.e. "whether the modifier is pressed, whatever"), and 
             * - `undefined` when the modifier is forbidden (i.e. "the modifier MUST NOT be pressed").
             * @type {{[modifier in KeyModifier]?: boolean}}
             * @readonly
             */
            defaultModifiers;

            /** 
             * Name of ***this*** {@link KeyboardShortcut}, that will be shown to the user when opening the keyboard shortcuts modal/window.
             * @type {LanguageSensitiveObject<string>|string|undefined} 
             */
            #name = "anonymous";

            /** 
             * Description of ***this*** {@link KeyboardShortcut}, that will be shown to the user when opening the keyboard shortcuts modal/window.
             * @type {LanguageSensitiveObject<string>|string|undefined} 
             */
            #desc = undefined;

            /** 
             * Additional info about ***this*** {@link KeyboardShortcut}, that will be shown to the user when opening the keyboard shortcuts modal/window.
             * @type {LanguageSensitiveObject<string>|string|undefined} 
             */
            #info = undefined;

            /** 
             * Action that is performed whenever ***this*** {@link KeyboardShortcut} is performed.
             * @type {Function|(() => any)} 
             */
            #action = () => {};

            /** 
             * Defines whether ***this*** {@link KeyboardShortcut} can be seen in the keyboard shortcuts' settings.
             * @type {boolean} 
             * @readonly 
             */
            visible;

            /** 
             * @type {string[]}
             */
            static takenCombinations = [];

        //#endregion 



        // MARK:                 — constructor —
        /**
         * @param {LanguageSensitiveObject<string> | string} key 
         * @param {{[modifier in KeyModifier]?: boolean}} [modifiers] All the modifiers. Each element of this object `alt`, `ctrl`, `shift`, `meta`, and `repeated` take as value one of the following values: `true` (for "required"), `false` (for "whatever", as in "not required"), `undefined` (for "forbidden", as in "must NOT figure in the keyboard combination").
         * @param {LanguageSensitiveObject<string> | string} [name]             Name of ***this*** {@link KeyboardShortcut}, that will be shown to the user when opening the keyboard shortcuts modal/window.
         * @param {LanguageSensitiveObject<string> | string} [desc=undefined]   Description of ***this*** {@link KeyboardShortcut}, that will be shown to the user when opening the keyboard shortcuts modal/window.
         * @param {LanguageSensitiveObject<string> | string} [info=undefined]   Additional info about ***this*** {@link KeyboardShortcut}, that will be shown to the user when opening the keyboard shortcuts modal/window.
         * @param {Function|(() => any)} [action] Action that is performed whenever ***this*** {@link KeyboardShortcut} is performed. Pass a function and not an arrow function if you have any need `this` to be ***this*** {@link KeyboardShortcut}.
         * @param {boolean} [visible=true] Controls whether the created {@link KeyboardShortcut} appears in the settings.
         */
        constructor(key, {alt, ctrl, shift, meta, repeated}={}, name="anonymous", desc=undefined, info=undefined, action=()=>{}, visible=true) {
            this.defaultKey = key;
            this.defaultModifiers = {alt, ctrl, shift, meta, repeated};

            this.#key = key;
            this.#modifiers = {alt, ctrl, shift, meta, repeated};
            this.#name = name;
            this.#desc = desc;
            this.#info = info;
            this.#action = action;

            this.visible = visible;

            if (!KeyboardShortcut.takenCombinations.includes(this.toString())) {
                KeyboardShortcut.takenCombinations.push(this.toString())
            } else {
                const errMsg = "This keyboard shortcut combination is already taken! "+this.toString()+".";
                alert(errMsg);
                throw new Error(errMsg);
            }
        }




        // MARK:               — encapsulation —
        //#region 

            /** Name of ***this*** {@link KeyboardShortcut}, that will be shown to the user when opening the keyboard shortcuts modal/window. */
            get name() { return this.#name instanceof LanguageSensitiveObject ? this.#name.content : this.#name }

            /** Key currently associated to ***this*** {@link KeyboardShortcut}. */
            get key() { return this.#key instanceof LanguageSensitiveObject ? this.#key.content : this.#key }
            set key(value) { this.#key=value; }

            /**
             * Current modifiers to be pressed along with the key associated to ***this*** {@link KeyboardShortcut}.
             * Each key takes as value:
             * - `true` when the modifier is required (i.e. "the modifier MUST be pressed"), 
             * - `false` when the modifier is not required (i.e. "whether the modifier is pressed, whatever"), and 
             * - `undefined` when the modifier is forbidden (i.e. "the modifier MUST NOT be pressed").
             */
            get modifiers() { return this.#modifiers }
            set modifiers(value) { this.#modifiers=value; }

            /**
             * Current alt modifier status, with:
             * - `true` when the modifier is required (i.e. "the modifier MUST be pressed"), 
             * - `false` when the modifier is not required (i.e. "whether the modifier is pressed, whatever"), and 
             * - `undefined` when the modifier is forbidden (i.e. "the modifier MUST NOT be pressed").
             */
            get alt() { return this.#modifiers.alt }
            set alt(value) { this.#modifiers.alt=value; }

            /**
             * Current ctrl modifier status, with:
             * - `true` when the modifier is required (i.e. "the modifier MUST be pressed"), 
             * - `false` when the modifier is not required (i.e. "whether the modifier is pressed, whatever"), and 
             * - `undefined` when the modifier is forbidden (i.e. "the modifier MUST NOT be pressed").
             */
            get ctrl() { return this.#modifiers.ctrl }
            set ctrl(value) { this.#modifiers.ctrl=value; }

            /**
             * Current shift modifier status, with:
             * - `true` when the modifier is required (i.e. "the modifier MUST be pressed"), 
             * - `false` when the modifier is not required (i.e. "whether the modifier is pressed, whatever"), and 
             * - `undefined` when the modifier is forbidden (i.e. "the modifier MUST NOT be pressed").
             */
            get shift() { return this.#modifiers.shift }
            set shift(value) { this.#modifiers.shift=value; }

            /**
             * Current meta modifier status, with:
             * - `true` when the modifier is required (i.e. "the modifier MUST be pressed"), 
             * - `false` when the modifier is not required (i.e. "whether the modifier is pressed, whatever"), and 
             * - `undefined` when the modifier is forbidden (i.e. "the modifier MUST NOT be pressed").
             */
            get meta() { return this.#modifiers.meta }
            set meta(value) { this.#modifiers.meta=value; }

            /**
             * Current repeated modifier status, with:
             * - `true` when the modifier is required (i.e. "the modifier MUST be pressed"), 
             * - `false` when the modifier is not required (i.e. "whether the modifier is pressed, whatever"), and 
             * - `undefined` when the modifier is forbidden (i.e. "the modifier MUST NOT be pressed").
             */
            get repeated() { return this.#modifiers.repeated }
            set repeated(value) { this.#modifiers.repeated=value; }

            /** 
             * Description of ***this*** {@link KeyboardShortcut}, that will be shown to the user when opening the keyboard shortcuts modal/window.
             */
            get desc() { return this.#desc instanceof LanguageSensitiveObject ? this.#desc.content : this.#desc }

            /** 
             * Additional info about ***this*** {@link KeyboardShortcut}, that will be shown to the user when opening the keyboard shortcuts modal/window.
             */
            get info() { return this.#info instanceof LanguageSensitiveObject ? this.#info.content : this.#info }

            /** Action that is performed whenever ***this*** {@link KeyboardShortcut} is performed. */
            get action() { return this.#action }

        //#endregion 







        // MARK:                   — methods —
        //#region 



            // MARK: toString()
            /**
             * Gives a string representation of ***this*** {@link KeyboardShortcut}.
             */
            toString() {
                return (this.#name instanceof LanguageSensitiveObject ? this.#name.languageSensitiveContent.en : this.#name) + " = " 
                    + (this.#modifiers.repeated === true ? "repeated "  : (this.#modifiers.repeated === false ? "" : "not-repeated "))
                    + (this.#modifiers.alt      === true ? "alt + "     : (this.#modifiers.alt      === false ? "" : "no-alt + "))
                    + (this.#modifiers.ctrl     === true ? "ctrl + "    : (this.#modifiers.ctrl     === false ? "" : "no-ctrl + "))
                    + (this.#modifiers.shift    === true ? "shift + "   : (this.#modifiers.shift    === false ? "" : "no-shift + "))
                    + (this.#modifiers.meta     === true ? "meta + "    : (this.#modifiers.meta     === false ? "" : "no-meta + "))
                    + this.#key
            }



            // MARK: isDefault()
            /**
             * Checks whether the key currently bound to ***this*** {@link KeyboardShortcut} with its modifiers is still the default key with its default modifiers.
             * @returns `true` if the key of ***this*** {@link KeyboardShortcut} with its modifiers is still the default key with its default modifiers, `false` otherwise.
             */
            isDefault() {
                return this.#key === this.defaultKey 
                    && 
                    this.#modifiers.alt === this.defaultModifiers.alt
                    && 
                    this.#modifiers.ctrl === this.defaultModifiers.ctrl
                    && 
                    this.#modifiers.shift === this.defaultModifiers.shift
                    && 
                    this.#modifiers.meta === this.defaultModifiers.meta
                    && 
                    this.#modifiers.repeated === this.defaultModifiers.repeated
                ;
            }



            // MARK: restoreDefault()
            /**
             * Restores the default key and default modifiers of ***this*** {@link KeyboardShortcut} to its key and modifiers currently bound.
             */
            restoreDefault() { this.#key = this.defaultKey; this.#modifiers = this.defaultModifiers; return this; }




            // MARK: matchKeyInput()
            /**
             * Matches the key + modifiers of the given {@link KeyboardEvent} against the {@link RegExp} associated to ***this*** {@link KeyboardShortcut}.
             * 
             * @param {KeyboardEvent} keyboardEvent Pass the {@link KeyboardEvent} triggered by an onkey event from which this method is called.
             * @returns {boolean} `true` if the {@link KeyboardEvent} does match ***this*** {@link KeyboardShortcut}'s informations. `false` otherwise.
             */
            matchKeyInput(keyboardEvent) {
                const keyPressed = keyboardEvent.toString();
                const splitKeyPressed = keyPressed.split(/\s\+\s|\s/);

                for (const modifier of /** @type {KeyModifier[]} */ (Object.keys(this.#modifiers))) {
                    if (
                        this.#modifiers[modifier] === true && !splitKeyPressed.includes(modifier)
                        ||
                        this.#modifiers[modifier] === undefined && splitKeyPressed.includes(modifier)
                    ) {
                        return false;
                    } else if (splitKeyPressed.includes(modifier)) {
                        const modifierIndex = splitKeyPressed.indexOf(modifier);
                        splitKeyPressed.splice(modifierIndex, 1);
                    }
                }

                if (splitKeyPressed[0] === this.#key) return true;
                else return false;
            }


        //#endregion 







        // MARK: _________________________________________

    }
    /** @type {any} */ (globalThis).KeyboardShortcut = KeyboardShortcut;


    // MARK: ———  KEYBOARDSHORTCUTS  ———
    class KeyboardShortcuts {




        // MARK:                  — properties —
        //#region 


            /** @type {KeyboardShortcut} @readonly */
            debug;


            /** @type {KeyboardShortcut} @readonly */
            closeWindow;


            /** @type {KeyboardShortcut} @readonly */
            switchLanguage;


            /** @type {KeyboardShortcut} @readonly */
            toggleEditMode;


            /** @type {KeyboardShortcut} @readonly */
            toggleCompactView;


        //#endregion 


        // MARK:                 — constructor —
        /**
         * @param {{[shortcutName: string]: { key: string, modifiers: { [K in KeyModifier]: boolean } }}} parsedShortcuts 
         */
        constructor(parsedShortcuts={}) {
            this.debug = new KeyboardShortcut(
                "R", {ctrl: true}, 
                new LanguageSensitiveObject({
                    en: "debug",
                    fr: "debug"
                }), 
                undefined, undefined, 
                () => { debugger }, 
                false
            );


            this.closeWindow = new KeyboardShortcut(
                "Escape", undefined, 
                new LanguageSensitiveObject({
                    en: "Close Window",
                    fr: "Fermer la Fenêtre"
                }), 
                new LanguageSensitiveObject({
                    en: "Close the window you are currently focused on.",
                    fr: "Ferme la fenêtre sur laquelle vous êtes actuellement focalisé."
                }), 
                undefined, 
                () => {}
            );


            this.switchLanguage = new KeyboardShortcut(
                "L", {shift: true}, 
                new LanguageSensitiveObject({
                    en: "Switch language",
                    fr: "Changer la langue"
                }), 
                new LanguageSensitiveObject({
                    en: "Switch between french and english display language.",
                    fr: "Bascule la langue d'affichage entre français et anglais."
                }), 
                undefined, 
                () => { if (ECAMDashboard.lang === "en") ECAMDashboard.lang = "fr"; else ECAMDashboard.lang = "en"; ECAMDashboard.render(true); return ECAMDashboard.lang }
            );


            this.toggleEditMode = new KeyboardShortcut(
                "E", {shift: true}, 
                new LanguageSensitiveObject({
                    en: "Toggle Edit Mode",
                    fr: "Basculer le Mode d'Édition"
                }), 
                new LanguageSensitiveObject({
                    en: "Toggle the display between edit mode and view mode.",
                    fr: "Bascule l'affichage entre le mode d'édition et le mode de visualisation."
                }), 
                undefined, 
                () => { return ECAMDashboard.instance.editMode = !ECAMDashboard.instance.editMode }
            );


            this.toggleCompactView = new KeyboardShortcut(
                "D", {shift: true}, 
                new LanguageSensitiveObject({
                    en: "Toggle Compact Mode",
                    fr: "Basculer le Mode Compact"
                }), 
                new LanguageSensitiveObject({
                    en: "Toggle the display between compact view and detailed mode.",
                    fr: "Bascule l'affichage entre la vue compact et la vue détaillée."
                }), 
                undefined, 
                () => { return ECAMDashboard.instance.compactView = !ECAMDashboard.instance.compactView }
            );


            if (parsedShortcuts?.closeWindow !== undefined) {
                this.closeWindow.key = parsedShortcuts.closeWindow.key;
                this.closeWindow.modifiers = parsedShortcuts.closeWindow.modifiers;
            }

        }




        // MARK:                   — methods —
        //#region 




            // MARK: toCacheString()
            /**
             * Creates the cache string of the current {@link KeyboardShortcuts}.
             * It only takes {@link KeyboardShortcut}s that have changed compared to their own's default setting.
             * ```
             *  JSON.stringify({
             *      [KeyboardShortcutName: string]: {
             *          key: string, modifiers: { alt?: boolean, ctrl?: boolean, shift?: boolean, meta?: boolean, repeated?: boolean } } 
             *      }
             *  )
             * ```
             */
            toCacheString() {
                return JSON.stringify(
                    Object.fromEntries(
                        Object.entries(this)
                            .filter((/** @type {[String, KeyboardShortcut]} */ entry) => { return !(entry[1].visible && entry[1].isDefault()) })
                            .map((/** @type {[String, KeyboardShortcut]} */ entry) => {
                                return [entry[0], { key: entry[1].key, modifiers: entry[1].modifiers }]
                            })
                    )
                );
            }



            // MARK: hasChanges()
            /**
             * Checks if any of the {@link KeyboardShortcut}s has been modified.
             * @returns {boolean} `true` if at least one {@link KeyboardShortcut} has been modified. `false` otherwise.
             */
            hasChanges() {
                for (const ks of Object.values(this)) {
                    if (ks instanceof KeyboardShortcut && !ks.isDefault()) return true;
                }

                return false
            }



            // MARK: restoreDefaults()
            /**
             * Restores every {@link KeyboardShortcut} to its default setting.
             */
            restoreDefaults() {
                for (const ks of Object.values(this)) {
                    if (ks instanceof KeyboardShortcut && !ks.isDefault()) ks.restoreDefault();
                }

                return this;
            }



            // MARK: findMatch()
            /**
             * Finds a match between the given {@link KeyboardEvent} and the {@link KeyboardShortcut}s set up.
             * @param {KeyboardEvent} keyboardEvent The {@link KeyboardEvent} fired by a onkey/onkeydown/onkeyup event.
             */
            findMatch(keyboardEvent) {
                Object.values(this).forEach((/** @type {KeyboardShortcut} */ ks) => {
                    if (ks instanceof ECAMDashboard) return;

                    if (ks.matchKeyInput(keyboardEvent)) {
                        console.log("Triggering: ", ks)
                        console.log("Result: ", ks.action())
                    }
                })

                return this;
            }

        //#endregion 






        // MARK: _________________________________________

    }
    /** @type {any} */ (globalThis).KeyboardShortcuts = KeyboardShortcuts;

//#endregion BACKEND





// MARK: ——————————————————















// MARK: ——————————————————





//#region ========  FRONTEND  ========




    // MARK: ——————————————————
    ;







    // MARK: ———               CARD               ———
    class Card {





        // MARK:                  — properties —
        //#region 

            /** 
             * The {@link HTMLElement} linked to ***this*** {@link Card}. 
             * @type {HTMLElement} 
             */
            #html;


            /**
             * Object containing the constant data specific to ***this*** {@link Card}.
             * @type {Partial<CSSStyleDeclaration>}
             */
            #displayData = {};

        //#endregion                  — properties —





        // MARK:                  — constructor —
        /**
         *
         * @param {Object} param0
         * @param {string}                          [param0.htmlClassName] Name of the HTML class of ***this*** {@link Card}'s outerHTML.
         * @param {string}                          [param0.id] Id of ***this*** {@link Card}'s outerHTML.
         * @param {Partial<CSSStyleDeclaration>}    [param0.displayData]
         */
        constructor({htmlClassName, id, displayData}) {

            if (displayData && Object.keys(displayData).length > 0) this.#displayData = displayData;
            this.#html = document.createElement("div");

            if (htmlClassName) this.#html.className = htmlClassName;
            if (id) this.#html.id = id;
            Object.assign(this.#html.style, this.#displayData)

        }



        // MARK:               — encapsulation —
        //#region 

            /** 
             * The {@link HTMLElement} linked to ***this*** {@link Card}. 
             * @type {HTMLElement} 
             * @readonly
             */
            get html() { return this.#html; }

        //#endregion               — encapsulation —





        // MARK:                   — methods —
        //#region 



        //#endregion




        // MARK: ——————————————————
    }
    /** @type {any} */ (globalThis).Card = Card;


    // MARK: ———         SUBJECTCARD        ———
    class SubjectCard extends Card {





        // MARK:                  — properties —
        //#region 


            /** The {@link Subject} corresponding to ***this*** {@link SubjectCard}. @type {Subject} @readonly */
            #subject;


            /** The {@link Module} corresponding to ***this*** {@link SubjectCard}. @type {Module|string|undefined} @readonly */
            #module;


            /** The {@link Semester} corresponding to ***this*** {@link SubjectCard}. @type {Semester|number|undefined} @readonly */
            #semester;


        //#endregion                  — properties —





        // MARK:                 — constructor —
        /**
         * @param {Subject} subject The {@link Subject} to create a {@link SubjectCard} from.
         */
        constructor(subject) {
            const moduleName    = subject.module instanceof Module ? subject.module.name : subject.module;
            const semesterName  = subject.semester instanceof Semester ? subject.semester.number : subject.semester;

            super({htmlClassName: "subject-card", id: "subject-card-"+subject.name.replaceSpacesWithDashes()+"-from-"+moduleName?.replaceSpacesWithDashes()+"-in-semester-"+semesterName});

            this.#subject = subject;
        }


        // MARK:               — encapsulation —
        //#region 


            /**
             * The {@link Subject} corresponding to ***this*** {@link SubjectCard}.
             * @readonly
             */
            get subject() { return this.#subject }

            /**
             * The {@link Module} corresponding to ***this*** {@link SubjectCard}.
             * @readonly
             */
            get module() { return this.#module }

            /**
             * The {@link Semester} corresponding to ***this*** {@link SubjectCard}.
             * @readonly
             */
            get semester() { return this.#semester }


        //#endregion 



        // MARK: ——————————————————
    }
    /** @type {any} */ (globalThis).SubjectCard = SubjectCard;


    // MARK: ———         MODULECARD        ———
    class ModuleCard extends Card {





        // MARK:                  — properties —
        //#region 


            /** The {@link Module} corresponding to ***this*** {@link ModuleCard}. @type {Module} @readonly */
            #module;

            /** The {@link Semester} corresponding to ***this*** {@link ModuleCard}. @type {Semester|number|undefined} @readonly */
            #semester;


        //#endregion                  — properties —





        // MARK:                 — constructor —
        /**
         * @param {Module} module The {@link Module} to create a {@link ModuleCard} from.
         */
        constructor(module) {
            const semesterName  = module.semester instanceof Semester ? module.semester.number : module.semester;

            super({htmlClassName: "module-card", id: "module-card-"+module.name.replaceSpacesWithDashes()+"-in-semester-"+semesterName});

            this.#module = module;
            this.#semester = module.semester;
        }


        // MARK:               — encapsulation —
        //#region 


            /**
             * The {@link Module} corresponding to ***this*** {@link ModuleCard}. @type {Module} @readonly */
            get module() { return this.#module }

            /**
             * The {@link Semester} corresponding to ***this*** {@link ModuleCard}. @type {Semester|number|undefined} @readonly */
            get semester() { return this.#semester }


        //#endregion


        // MARK: ——————————————————
    }
    /** @type {any} */ (globalThis).ModuleCard = ModuleCard;


    // MARK: ———        SEMESTERCARD       ———
    class SemesterCard extends Card {





        // MARK:                  — properties —
        //#region 


            /** 
             * The {@link Semester} corresponding to ***this*** {@link SemesterCard}. 
             * @type {Semester}
             * @readonly
             */
            #semester;


        //#endregion                   — properties —





        // MARK:                 — constructor —
        /**
         * @param {Semester} semester The {@link Semester} to create a {@link SemesterCard} from.
         * @throws {TypeError} if a parameter isn't of the expected type.
         */
        constructor(semester) {
            if (!(semester instanceof Semester)) { throw new TypeError("Improper SemesterCard construction: wrong 'semester' argument type, was expecting a Semester") }
            super({htmlClassName: "semester-card", id: "semester-card-"+semester.number});

            this.#semester = semester;
        }


        // MARK:               — encapsulation —
        //#region 


            /**
             * The {@link Semester} corresponding to ***this*** {@link SemesterCard}.
             * @type {Semester}
             * @readonly
             */
            get semester() { return this.#semester }


        //#endregion


        // MARK: ——————————————————
    }
    /** @type {any} */ (globalThis).SemesterCard = SemesterCard;




    // -MARK:  
    ;



    // MARK: ———              MODAL              ———
    class Modal {





        // MARK:                  — properties —
        //#region 



        //#endregion 



        // MARK:                 — constructor —
        constructor() {

        }

    }
    /** @type {any} */ (globalThis).Modal = Modal;

//#endregion FRONTEND





// MARK: ——————————————————













// MARK: ——————————————————
;




// MARK: ======= ECAMDashboard ======
/**
 * Singleton
 */
class ECAMDashboard {





    // MARK:                  — properties —
    //#region


        /**
         * @type {Language}
         */
        static lang = "en";


        /**
         * Object with values being the key of the localStorage cache containing data for this ECAMDashboard, 
         * associated with keys that are short description of the value's meaning.
         * @readonly
         * @type {{
         *      settings:           "ECAM_GRADES_DASHBOARD-settings",
         *      moduleConfig:       "ECAM_GRADES_DASHBOARD-module_config",
         *      simGrades:          "ECAM_GRADES_DASHBOARD-sim_grades",
         *      keyboardShortcuts:  "ECAM_GRADES_DASHBOARD-keyboard_shortcuts",
         * }}
         */
        static cacheKeys = {
            /** @readonly */ settings:              "ECAM_GRADES_DASHBOARD-settings",
            /** @readonly */ moduleConfig:          "ECAM_GRADES_DASHBOARD-module_config",
            /** @readonly */ simGrades:             "ECAM_GRADES_DASHBOARD-sim_grades",
            /** @readonly */ keyboardShortcuts:     "ECAM_GRADES_DASHBOARD-keyboard_shortcuts",
        };


        /**
         * Version of the script.
         * @type {string}
         * @readonly
         */
        scriptVersion = "3.0.0";


        /**
         * Version of the script on the GitHub repo.
         * @type {string}
         * @readonly
         */
        scriptGitVersion = "1.0.0";


        /**
         * @type {boolean}
         */
        editMode = false;


        /**
         * Semester currently shown in the semester section.
         * Set it to NaN to show all the semesters.
         * @type {number}
         */
        currentSemester = NaN;


        /**
         * @type {boolean}
         */
        compactView = false;


        /**
         * Tracks whether the user is currently dragging a card or not.
         * @type {boolean}
         */
        dragging = false;


        /**
         * Global average of the user.
         * @type {number}
         */
        average = NaN;

        /**
         * Global average of the user's class.
         * @type {number}
         */
        classAvg = NaN;



        /**
         * Controls whether the dashboard is to operate in offline mode.
         * @type {boolean}
         */
        offline = false;




        /**
         * @type {ECAMDashboard}
         */
        static instance;



        /**
         * Keeps track of the timing at which the dashboard is done initializing, 
         * to control the behavior of some actions based on whether the dashboard is loading with the page or if an action of the user triggers another action.
         */
        static dashboardInitialized = false;




        /**
         * Array of all the {@link Semester}s of the user. 
         * @type {(Semester|undefined)[]}
         */
        semesters       = [];

        /**
         * Array of all the {@link Module}s of the user. 
         * @type {Module[]}
         */
        modules         = [];

        /**
         * Array of all the {@link Subject}s of the user. 
         * @type {Subject[]}
         */
        subjects        = [];

        /**
         * Array of all the {@link Grade}s of the user. 
         * @type {Grade[]}
         */
        grades          = [];

        /**
         * Fallback semester.
         * @readonly
         */
        semester0 = this.addSemester(0);

        /**
         * Array of all the non-read {@link Grade}s of the user. 
         * @type {Grade[]}
         */
        newGrades       = [];

        /**
         * Array of all the disabled {@link Grade}s of the user. 
         * ```
         * JSON.parse( localStorage.getItem("ECAM_DASHBOARD_DISABLED_GRADES") || "[]" )
         * ```
         * @type {Grade[]}
         */
        disabledGrades  = [];

        /**
         * Array of all the simulated {@link Grade}s of the user.
         * @type {Grade[]}
         * @readonly
         */
        sim;

        /**
         * Object representing the configuration of the modules for the user.
         * @type {{
         *      [semesterNumber: number]: {
         *          __object__: Semester,
         *          __modules__: string[],
         *          modules: {
         *              [moduleName: string]: {
         *                  __object__: Module,
         *                  __subjects__: string[],
         *                  subjects: {
         *                      [subjectName: string]: {
         *                          __object__: Subject, 
         *                          coefficient: number 
         *                      }
         *                  }
         *              }
         *          }
         *      }
         * }}
         * @readonly
         */
        moduleConfig        = this.retrieveCachedModuleConfig();

        /**
         * @type {Settings}
         * @readonly
         */
        settings            = this.retrieveCachedSettings();

        /**
         * @type {KeyboardShortcuts}
         * @readonly
         */
        keyboardShortcuts   = this.retrieveCachedKeyboardShortcuts();



        /**
         * {@link HTMLElement} of the table containing all the grades of the user.
         * @readonly
         */
        gradesTable = document.querySelector(".greyGridTable");


        /**
         * @readonly
         * @type {{
         *      reportIssue:      "https://github.com/Batkillulu/ECAM-Grades-Dashboard/issues/new?template=user-report-issue-template.md",
         *      suggestionIssue:  "https://github.com/Batkillulu/ECAM-Grades-Dashboard/issues/new?template=feature-improvement-request-template.md",
         *      configShare:      "https://github.com/Batkillulu/ECAM-Grades-Dashboard/issues/new?template=share-config-template.md",
         *      readMeHowToUse:   "https://github.com/Batkillulu/ECAM-Grades-Dashboard?tab=readme-ov-file#how-to-use-quick-start",
         *      contentsAPI:      "https://api.github.com/repos/Batkillulu/ECAM-Grades-Dashboard/contents",
         *      scriptRaw:        "https://raw.githubusercontent.com/Batkillulu/ECAM-Grades-Dashboard/refs/heads/main/ECAM%20Grades%20Dashboard.user.js",
         *      patchNotes:       string
         * }}
         */
        repoLinks = {
            /** @readonly */ reportIssue:       "https://github.com/Batkillulu/ECAM-Grades-Dashboard/issues/new?template=user-report-issue-template.md",
            /** @readonly */ suggestionIssue:   "https://github.com/Batkillulu/ECAM-Grades-Dashboard/issues/new?template=feature-improvement-request-template.md",
            /** @readonly */ configShare:       "https://github.com/Batkillulu/ECAM-Grades-Dashboard/issues/new?template=share-config-template.md",
            /** @readonly */ readMeHowToUse:    "https://github.com/Batkillulu/ECAM-Grades-Dashboard?tab=readme-ov-file#how-to-use-quick-start",
            /** @readonly */ contentsAPI:       "https://api.github.com/repos/Batkillulu/ECAM-Grades-Dashboard/contents",
            /** @readonly */ scriptRaw:         "https://raw.githubusercontent.com/Batkillulu/ECAM-Grades-Dashboard/refs/heads/main/ECAM%20Grades%20Dashboard.user.js",
            /** @readonly */ patchNotes:        `https://github.com/Batkillulu/ECAM-Grades-Dashboard/blob/v${this.scriptVersion}/CHANGELOG.md`
        }



        /**
         * @type {HTMLElement}
         * @readonly
         */
        html = document.createElement("div");


        /**
         * Tracks the timeout functions, in order to be able to stop them and prevent animation encroaching one another.
         * 
         * **HOW TO USE IT:**  
         * Give this object a new attribute with a key being a recognizable name (shortly describing the name of the function in timeout), associated to a value being the number
         * returned by the `setTimeout()` function (the unique id of the function in timeout, to pass as argument of `clearTimeout()` to stop the said function).
         * Don't forget to delete the attribute when the timeout is cleared.
         * @type {{[timeoutName: string]: number}}
         */
        timeouts = {};

    //#endregion





    // MARK:                 — constructor —
    /**
     * Builds the dashboard.
     * 
     * @param {boolean} offline 
     */
    constructor(offline=false) {
        this.initCSS();
        this.offline = offline;

        if (!offline) {
            const notes = document.createElement("li");
            notes.className = "private-community current-site";
            notes.title     = "Notes";
            notes.innerHTML = `<a href="/group/education/notes"><span class="site-name">Notes</span></a>`;

            const shortcutsBar = document.querySelector("#ecam-place-menu");
            const scolarite = shortcutsBar?.querySelector(".private-community.current-site");
            scolarite?.classList?.remove("current-site");
            shortcutsBar?.querySelector(".taglib-my-places")?.appendChild(notes);
        }


        this.parseGrades();
        this.sim = this.retrieveCachedSimGrades();
        this.computeAllStats();

        this.render()

        ECAMDashboard.dashboardInitialized = true;
    }


    // MARK:               — encapsulation —
    //#region 

        get lang() {
            return ECAMDashboard.lang;
        }
        set lang(value) {
            ECAMDashboard.lang = value;
        }

    //#endregion 



    // MARK:                   — methods —
    //#region



        //#region — Singleton




            // MARK: initInstance()
            /**
             * Builds the instance of the {@link ECAMDashboard} singleton.
             * 
             * @param {boolean} offline 
             */
            static initInstance(offline) {
                return ECAMDashboard.instance = new ECAMDashboard(offline);
            }



            // MARK: render()
            /**
             * 
             * @param {boolean} [fadeIn] 
             */
            static render(fadeIn) {
                if (ECAMDashboard.dashboardInitialized) ECAMDashboard.instance.render(fadeIn);
                return ECAMDashboard.instance;
            }

        //#endregion 





        //#region — Backend






            // MARK: computeAllStats()
            /**
             * Computes the stats of every {@link Semester}, {@link Module} and {@link Subject}.
             *
             * @returns ***this*** {@link ECAMDashboard}.
             */
            computeAllStats() {
                this.semesters.forEach(sem => { if (sem) sem.computeStats(true, true) })

                // this.average = Semester.average(this.semesters)
                // this.classAvg = Semester.classAverage(this.semesters)
                this.average = Grade.average(this.grades);
                this.classAvg = Grade.classAverage(this.grades);

                return this;
            }




            // MARK:     — Git fetching
            //#region 

                fetchFromGit() {

                }



                // MARK: runUpdateCheck
                /**
                 * Runs an update check, by fetching the script from the Github repo, and comparing the script version number.
                 * 
                 * @returns The script version number in question.
                 */
                async runUpdateCheck() {
                    return await fetch(this.repoLinks.scriptRaw, {method: "GET"})
                    .then(async (response) => {
                        const scriptGitVersion = /** @type {RegExpMatchArray} */ ((await response.text()).match(/\/\/ @version( +)(\d+(\.\d+|\.|)+)/))[2].trim();
                        let newUpdate = false;
                        let hasAMoreRecentUpdate = false;

                        if (scriptGitVersion.split(".").length > this.scriptVersion.trim().split(".").length) {
                            newUpdate = true;
                        }
                        else {
                            scriptGitVersion.split(".").forEach((versElem, versIndex) => {
                                // If the git script version has a version number element HIGHER than the current client's script, then we want to update (we stop the scan)
                                if ( !hasAMoreRecentUpdate && !newUpdate && ( Number(versElem) > Number(this.scriptVersion.trim().split(".")?.[versIndex] || -1) ) ) {
                                    newUpdate = true;
                                }
                                // If the git script version has a version number element LOWER than the current client script's, then we keep the current script (we stop the scan)
                                else if ( !hasAMoreRecentUpdate && !newUpdate && ( Number(versElem) < Number(this.scriptVersion.trim().split(".")?.[versIndex] || -1) ) ) {
                                    hasAMoreRecentUpdate = true;
                                }
                                // If the git script version has a version number element is the same as the current client script's,
                                // then we move on to the next version number element (keep going with the scan)
                            })
                        }


                        if (newUpdate) this.updateAvailable();

                        return scriptGitVersion;
                    })
                }

            //#endregion 





            //MARK:     — Parsing
            //#region 





                // MARK: gradeFromString()
                /**
                 * Creates a {@link Grade} from a string. Use to parse the grades' table's rows.
                 * 
                 * @param {string} string String to parse as a {@link Grade}.
                 * @returns {Grade | undefined} The {@link Grade} that could be identified from the given string. `undefined` if the string couldn't be parsed to a {@link Grade}.
                 */
                gradeFromString(string) {
                    const delimit = Grade.gradePathSeparator;
                    const semRegExp             = new RegExp(`(?<semester>[^(${ delimit})]+)${delimit}`);
                    const modRegExp             = new RegExp(`(?<module>[^(${   delimit})]+)${delimit}`);
                    const subjRegExp            = new RegExp(`(?<subject>[^(${  delimit})]+)${delimit}`);
                    const titleRegExp           = /(?<title>.+) :/;
                    const gradeRegExp           = /(?<grade>\d{1,2}(?:\.\d{1,2})?)\/20 vs /;
                    const classAvgRegExp        = /(?<classAvg>(?:\d{1,2}(?:\.\d{1,2})?)| — )\/20, /;
                    const coefRegExp            = /(?<coef>\d{1,2}(?:\.\d{1,2})?)% /;
                    const idRegExp              = /(\((?<id>\d+)\) )?/;
                    const profRegExp            = /(\((?<prof>[^\)]+)\) )?/;
                    const dateRegExp            = /\((?<date>[^\)]+)\) /;
                    const enabledRegExp         = /\[(?<enabled>ON|OFF)/;
                    const markedAsReadRegExp    = /(?<markedAsRead>, UNREAD)?\]/;

                    const regExp = new RegExp(""
                        +semRegExp.source
                        +modRegExp.source
                        +subjRegExp.source
                        +titleRegExp.source
                        +gradeRegExp.source
                        +classAvgRegExp.source
                        +coefRegExp.source
                        +idRegExp.source
                        +profRegExp.source
                        +dateRegExp.source
                        +enabledRegExp.source
                        +markedAsReadRegExp.source
                    );


                    const match = string.match(regExp);

                    if (match) {
                        const semester      = this.ensureSemester(typeof match?.groups?.semester === "string" ? parseInt(match?.groups?.semester) : NaN);
                        const module        = this.ensureModule(match?.groups?.module || "", semester);
                        const subject       = this.ensureSubject(match?.groups?.subject || "", module, semester);
                        const title         = match?.groups?.title;
                        const grade         = parseFloat(match?.groups?.grade || "NaN");
                        const classAvg      = parseFloat(match?.groups?.classAvg || "NaN");
                        const coef          = parseFloat(match?.groups?.coef || "NaN");
                        const id            = parseFloat(match?.groups?.id || "NaN");
                        const isSim         = !isNaN(id);
                        const prof          = match?.groups?.prof;
                        const date          = match?.groups?.date;
                        const enabled       = (match?.groups?.enabled === "ON" || match?.groups?.enabled === "OFF") ? (match?.groups?.enabled === "ON") : true;
                        const markedAsRead  = match?.groups?.markedAsRead === ", UNREAD";

                        const parsedGrade = new Grade(
                            grade,
                            coef,
                            subject,
                            title,
                            isSim,
                            classAvg,
                            prof,
                            date,
                            id
                        );

                        parsedGrade.enabled       = enabled;
                        parsedGrade.read  = markedAsRead;

                        return parsedGrade;
                    }
                }






                // MARK: parseGrades()
                /**
                 * Reads the grades from the grades table, and create {@link Grade} instances.
                 *
                 * @returns ***this*** {@link ECAMDashboard}
                 */
                parseGrades() {
                    this.retrieveCachedModuleConfig();


                    if (this.gradesTable) {
                        const rows = document.querySelectorAll("table.greyGridTable tbody tr");

                        for (const row of rows) {
                            const cells = row.querySelectorAll("td");

                            if (cells.length >= 6 && cells[0].textContent.includes("/20")) {
                                const label     = cells[1].textContent.trim();
                                const grade     = parseFloat(cells[0].textContent.replace(",", ".").replace("/20", "")) || 0;
                                const coef      = parseFloat(cells[2].textContent.replace(",", ".").replace("%",   "")) || 0;
                                const classAvg  = parseFloat(cells[3].textContent.replace(",", ".").replace("/20", "")) || 0;
                                const prof      = cells[4].textContent.trim();
                                const date      = cells[5].textContent.trim();
                                const semMatch  = label.match(/Semester\s+(\d+)/i);
                                const semester  = semMatch ? parseInt(semMatch[1]) : this.semester0.number;
                                const parts     = label.split(" - ").map(p => p.trim());
                                const subject   = parts.length >= 3 ? parts.slice(1,-1).join(" - ") : label;
                                const title     = parts.length >= 2 ? parts.at(-1) : "";
                                const module    = this.hasSubject(subject, undefined, semester)
                                    ? this.getSubject(subject, undefined, semester).module.name
                                    : Module.unclassified
                                ;

                                this.addGrade(
                                    grade*(100/Grade.parsedDenominator), 
                                    subject, 
                                    module, 
                                    semester, 
                                    coef, 
                                    title, 
                                    false, 
                                    classAvg*(100/Grade.parsedDenominator), 
                                    prof, 
                                    date
                                )
                            }
                        }


                        // if (this.savedReadGrades.length == 0) {
                        //     this.newGrades = [];
                        //     this.savedReadGrades = this.grades;
                        // }
                        // else {
                        //     this.newGrades = compareArraysOfObjects(this.grades, this.savedReadGrades).more;
                        // }
                    }
                    else {
                        // this.newGrades = [];
                        // this.grades = this.savedReadGrades;
                    }

                    return this;
                }

            //#endregion 






            //MARK:     — Grades
            //#region 






                // MARK: addGrade()
                /**
                 * Adds a {@link Grade} to the backend of ***this*** {@link ECAMDashboard}
                 * 
                 * @param {number}          grade           The value of the {@link Grade}, a number no greater than 100, as a %.
                 * @param {Subject|string}  subject         The {@link Subject} (or its name) of the {@link Grade}. If a string is given, the `semester` parameter MUST be non-undefined.
                 * @param {Module|string}   [module]        The {@link Module} (or its name) of the {@link Grade}. If `undefined` is given, the unclassified {@link Module} of the semester will be used.
                 * @param {Semester|number} [semester]      The {@link Semester} (or its number) of the {@link Grade}. MUST be non-undefined if a string is given to the `subject` parameter.
                 * @param {number}          [coef]          Value of the coefficient of the {@link Grade} in its {@link Subject}, a positive float number no greater than 100, as a %.
                 * @param {string}          [title=" — "]   The title of the {@link Grade}. " — " by default.
                 * @param {boolean}         [isSim=false]   `true` if the {@link Grade} is simulated, `false` otherwise. `false` by default.
                 * @param {number}          [classAvg]      Value of the class' average of the {@link Grade}, a positive float number no greater than 100, as a %. `NaN` by default.
                 * @param {string}          [prof=" — "]    Name of the teacher.s who published the {@link Grade}. " — " by default.
                 * @param {string}          [date=" — "]    Date of publication of ***this*** {@link Grade} entered by the administration. " — " by default.
                 * @param {boolean}         [enabled=true]  `true` if the {@link Grade} is enabled (so it counts in the calculation of the averages), `false` otherwise. 
                 * @param {number}          [id]            A 17-digits *wannabe-unique* id number for a simulated {@link Grade}, built from the time stamp of its creation.
                 * 
                 * @returns {Grade} The created/moved {@link Grade}.
                 * @throws {Error} If the {@link Grade} trying to be created exists under the exact same informations as another one of the same subject, or if an improper combination of parameter was given.
                 */
                addGrade(grade, subject, module=undefined, semester=undefined, coef=100, title=" — ", isSim=false, classAvg=undefined, prof=" — ", date=" — ", id=undefined, enabled=true) {
                    let sem  = semester;
                    let mod  = module;
                    let subj = subject;
                    
                    if (subject instanceof Subject) {
                        subj = subject;
                        mod = subj.module;
                        sem = subj.semester;
                    }
                    else {
                        if (module instanceof Module) {
                            mod = module;
                            sem = mod.semester;
                            subj = this.ensureSubject(subj, mod);
                        }
                        else if (typeof module === "string") {
                            if (semester instanceof Semester) {
                                sem = semester;
                            }
                            else if (typeof semester === "number") {
                                sem = this.ensureSemester(semester);
                            }
                            else {
                                throw new Error("\""+Grade.name+"\" could not be created, because the given `semester` parameter is left undefined, "
                                    +"while the given `subject` is a string and the given `module` is a number, "
                                    +"which isn't sufficient information to properly determine what "
                                    +"\"semester"+Grade.gradePathSeparator+"unclassified module"+Grade.gradePathSeparator+"subject\" path "
                                    +"the grade to create belongs to. In this case, `semester` should be given a number or a Semester object."
                                );
                            }

                            mod = this.ensureModule(module, sem);
                            subj = this.ensureSubject(subj, mod);
                        }
                        else {
                            if (semester instanceof Semester) {
                                sem = semester;
                            }
                            else if (typeof semester === "number") {
                                sem = this.ensureSemester(semester);
                            }
                            else {
                                throw new Error("\""+Grade.name+"\" could not be created, because the given `semester` parameter is left undefined, "
                                    +"while the given `subject` is a string and the given `module` is undefined, "
                                    +"which isn't sufficient information to properly determine what "
                                    +"\"semester"+Grade.gradePathSeparator+"unclassified module"+Grade.gradePathSeparator+"subject\" path "
                                    +"the grade to create belongs to. In this case, `semester` should be given a number or a Semester object."
                                );
                            }

                            mod = sem.unclassifiedModule;
                            subj = this.ensureSubject(subj, mod);
                        }
                    }


                    if (!this.hasGrade(grade, subj, mod, sem, coef, title, isSim, classAvg, prof, date, id)) {
                        const newGrade = new Grade(grade, coef, subj, title, isSim, classAvg, prof, date, id, enabled);

                        this.grades.push(newGrade);
                        if (isSim)      this.sim.push(newGrade);
                        if (!enabled)   this.disabledGrades.push(newGrade);

                        return newGrade;
                    }

                    throw new Error("\""+Grade.name+"\" could not be created, as another exists under the same informations:"
                        +"\n- semester"+Grade.gradePathSeparator+"module"+Grade.gradePathSeparator+"subject: "+subj.toString()
                        +"\n- title:    "+title
                        +"\n- grade:    "+grade
                        +"\n- coef:     "+coef
                        +"\n- date:     "+date
                        +"\n- isSim:    "+isSim
                        +"\n- classAvg: "+classAvg
                        +"\n- prof:     "+prof
                        +"\n- id:       "+id
                    )

                }




                // MARK: getGrade()
                /**
                 * Gets the {@link Grade} known to ***this*** {@link ECAMDashboard} from the given informations.
                 * 
                 * @param {Grade|number}    grade           The value of the {@link Grade} (or the {@link Grade} itself), a number no greater than 100, as a %.
                 * @param {Subject|string}  subject         The {@link Subject} (or its name) of the {@link Grade}. If a string is given, the `semester` parameter MUST be non-undefined.
                 * @param {Module|string}   [module]        The {@link Module} (or its name) of the {@link Grade}. If undefined is given, the unclassified {@link Module} of the semester will be used.
                 * @param {Semester|number} [semester]      The {@link Semester} (or its number) of the {@link Grade}. MUST be non-undefined if a string is given to the `subject` parameter.
                 * @param {number}          [coef]          Value of the coefficient of the {@link Grade} in its {@link Subject}, a positive float number no greater than 100, as a %.
                 * @param {string}          [title=" — "]   The title of the {@link Grade}.
                 * @param {boolean}         [isSim=false]   `true` if the {@link Grade} is simulated, `false` otherwise. 
                 * @param {number}          [classAvg]      Value of the class' average of the {@link Grade}, a positive float number no greater than 100, as a %.
                 * @param {string}          [prof=" — "]    Name of the teacher.s who published the {@link Grade} (default when no teacher was given: " — ")
                 * @param {string}          [date=" — "]    Date of publication of ***this*** {@link Grade} entered by the administration (default when no date was given: " — ").
                 * @param {number}          [id]            A 17-digits *wannabe-unique* id number for a simulated {@link Grade}, built from the time stamp of its creation. 
                 * @param {boolean}         [enabled=true]  `true` if the {@link Grade} is enabled (so it counts in the calculation of the averages), `false` otherwise. 
                 * 
                 * @returns {Grade} The found {@link Grade}.
                 * @throws {Error} If no {@link Grade} is found in ***this*** {@link ECAMDashboard} under the given informations, or if an improper combination of parameter was given.
                 */
                getGrade(grade, subject, module=undefined, semester=undefined, coef=undefined, title=undefined, isSim=undefined, classAvg=undefined, prof=undefined, date=undefined, id=undefined, enabled=undefined) {
                    let sem  = semester;
                    let mod  = module;
                    let subj = subject;
                    
                    if (subject instanceof Subject) {
                        subj = subject;
                        mod = subj.module;
                        sem = subj.semester;
                    }
                    else {
                        if (module instanceof Module) {
                            mod = module;
                            sem = mod.semester;
                            subj = this.ensureSubject(subj, mod);
                        }
                        else if (typeof module === "string") {
                            if (semester instanceof Semester) {
                                sem = semester;
                            }
                            else if (typeof semester === "number") {
                                sem = this.ensureSemester(semester);
                            }
                            else {
                                throw new Error("\""+Grade.name+"\" could not be searched, because the given `semester` parameter is left undefined, "
                                    +"while the given `subject` is a string and the given `module` is a number, "
                                    +"which isn't sufficient information to properly determine what "
                                    +"\"semester"+Grade.gradePathSeparator+"unclassified module"+Grade.gradePathSeparator+"subject\" path "
                                    +"the grade to find belongs to. In this case, `semester` should be given a number or a Semester object."
                                );
                            }

                            mod = this.ensureModule(module, sem);
                            subj = this.ensureSubject(subj, mod);
                        }
                        else {
                            if (semester instanceof Semester) {
                                sem = semester;
                            }
                            else if (typeof semester === "number") {
                                sem = this.ensureSemester(semester);
                            }
                            else {
                                throw new Error("\""+Grade.name+"\" could not be searched, because the given `semester` parameter is left undefined, "
                                    +"while the given `subject` is a string and the given `module` is undefined, "
                                    +"which isn't sufficient information to properly determine what "
                                    +"\"semester"+Grade.gradePathSeparator+"unclassified module"+Grade.gradePathSeparator+"subject\" path "
                                    +"the grade to find belongs to. In this case, `semester` should be given a number or a Semester object."
                                );
                            }

                            mod = sem.unclassifiedModule;
                            subj = this.ensureSubject(subj, mod);
                        }
                    }


                    for (const g of this.grades) {
                        if (
                            grade instanceof Grade
                            ? g.equals(grade)
                            : (
                                g.grade === grade
                                &&
                                g.subject === subj
                                &&
                                g.module === mod
                                &&
                                g.semester === sem
                                &&
                                (coef && g.coef === coef)
                                &&
                                (title && g.title === title)
                                &&
                                (isSim && g.isSim === isSim)
                                &&
                                (classAvg && g.classAvg === classAvg)
                                &&
                                (prof && g.prof === prof)
                                &&
                                (date && g.date === date)
                                &&
                                (id && g.id === id)
                                &&
                                (
                                    enabled === undefined
                                    ||
                                    (enabled === true && g.enabled === true)
                                    ||
                                    (enabled === false && g.enabled === false)
                                )
                            )
                        ) return g
                    }

                    throw new Error(
                        "The Grade with the following informations is not known to this "+ECAMDashboard.name+":"
                        +"\n- semester"+Grade.gradePathSeparator+"module"+Grade.gradePathSeparator+"subject: "+subj.toString()
                        +"\n- title: "+title
                        +"\n- grade: "+grade
                        +"\n- coef: "+coef
                        +"\n- date: "+date
                        +"\n- isSim: "+isSim
                        +"\n- classAvg: "+classAvg
                        +"\n- prof: "+prof
                        +"\n- id: "+id
                    );
                }


                // MARK: getEnabledGrade()
                /**
                 * Gets the enabled {@link Grade} known to ***this*** {@link ECAMDashboard} from the given informations.
                 * 
                 * @param {Grade|number}    grade           The value of the {@link Grade} (or the {@link Grade} itself), a number no greater than 100, as a %.
                 * @param {Subject|string}  subject         The {@link Subject} (or its name) of the {@link Grade}. If a string is given, the `semester` parameter MUST be non-undefined.
                 * @param {Module|string}   [module]        The {@link Module} (or its name) of the {@link Grade}. If undefined is given, the unclassified {@link Module} of the semester will be used.
                 * @param {Semester|number} [semester]      The {@link Semester} (or its number) of the {@link Grade}. MUST be non-undefined if a string is given to the `subject` parameter.
                 * @param {number}          [coef]          Value of the coefficient of the {@link Grade} in its {@link Subject}, a positive float number no greater than 100, as a %.
                 * @param {string}          [title=" — "]   The title of the {@link Grade}.
                 * @param {boolean}         [isSim=false]   `true` if the {@link Grade} is simulated, `false` otherwise. 
                 * @param {number}          [classAvg]      Value of the class' average of the {@link Grade}, a positive float number no greater than 100, as a %.
                 * @param {string}          [prof=" — "]    Name of the teacher.s who published the {@link Grade} (default when no teacher was given: " — ")
                 * @param {string}          [date=" — "]    Date of publication of ***this*** {@link Grade} entered by the administration (default when no date was given: " — ").
                 * @param {number}          [id]            A 17-digits *wannabe-unique* id number for a simulated {@link Grade}, built from the time stamp of its creation. 
                 * 
                 * @returns {Grade} The found enabled {@link Grade}.
                 * @throws {Error} If no enabled {@link Grade} is found in ***this*** {@link ECAMDashboard} under the given informations, or if an improper combination of parameter was given.
                 */
                getEnabledGrade(grade, subject, module=undefined, semester=undefined, coef=undefined, title=undefined, isSim=undefined, classAvg=undefined, prof=undefined, date=undefined, id=undefined) {
                    return this.getGrade(grade, subject, module, semester, coef, title, isSim, classAvg, prof, date, id, true)
                }


                // MARK: getDisabledGrade()
                /**
                 * Gets the disabled {@link Grade} known to ***this*** {@link ECAMDashboard} from the given informations.
                 * 
                 * @param {Grade|number}    grade           The value of the {@link Grade} (or the {@link Grade} itself), a number no greater than 100, as a %.
                 * @param {Subject|string}  subject         The {@link Subject} (or its name) of the {@link Grade}. If a string is given, the `semester` parameter MUST be non-undefined.
                 * @param {Module|string}   [module]        The {@link Module} (or its name) of the {@link Grade}. If undefined is given, the unclassified {@link Module} of the semester will be used.
                 * @param {Semester|number} [semester]      The {@link Semester} (or its number) of the {@link Grade}. MUST be non-undefined if a string is given to the `subject` parameter.
                 * @param {number}          [coef]          Value of the coefficient of the {@link Grade} in its {@link Subject}, a positive float number no greater than 100, as a %.
                 * @param {string}          [title=" — "]   The title of the {@link Grade}.
                 * @param {boolean}         [isSim=false]   `true` if the {@link Grade} is simulated, `false` otherwise. 
                 * @param {number}          [classAvg]      Value of the class' average of the {@link Grade}, a positive float number no greater than 100, as a %.
                 * @param {string}          [prof=" — "]    Name of the teacher.s who published the {@link Grade} (default when no teacher was given: " — ")
                 * @param {string}          [date=" — "]    Date of publication of ***this*** {@link Grade} entered by the administration (default when no date was given: " — ").
                 * @param {number}          [id]            A 17-digits *wannabe-unique* id number for a simulated {@link Grade}, built from the time stamp of its creation. 
                 * 
                 * @returns {Grade} The found disabled {@link Grade}.
                 * @throws {Error} If no disabled {@link Grade} is found in ***this*** {@link ECAMDashboard} under the given informations, or if an improper combination of parameter was given.
                 */
                getDisabledGrade(grade, subject, module=undefined, semester=undefined, coef=undefined, title=undefined, isSim=undefined, classAvg=undefined, prof=undefined, date=undefined, id=undefined) {
                    let sem  = semester;
                    let mod  = module;
                    let subj = subject;
                    
                    if (subject instanceof Subject) {
                        subj = subject;
                        mod = subj.module;
                        sem = subj.semester;
                    }
                    else {
                        if (module instanceof Module) {
                            mod = module;
                            sem = mod.semester;
                            subj = this.ensureSubject(subj, mod);
                        }
                        else if (typeof module === "string") {
                            if (semester instanceof Semester) {
                                sem = semester;
                            }
                            else if (typeof semester === "number") {
                                sem = this.ensureSemester(semester);
                            }
                            else {
                                throw new Error("\""+Grade.name+"\" could not be searched, because the given `semester` parameter is left undefined, "
                                    +"while the given `subject` is a string and the given `module` is a number, "
                                    +"which isn't sufficient information to properly determine what "
                                    +"\"semester"+Grade.gradePathSeparator+"unclassified module"+Grade.gradePathSeparator+"subject\" path "
                                    +"the grade to find belongs to. In this case, `semester` should be given a number or a Semester object."
                                );
                            }

                            mod = this.ensureModule(module, sem);
                            subj = this.ensureSubject(subj, mod);
                        }
                        else {
                            if (semester instanceof Semester) {
                                sem = semester;
                            }
                            else if (typeof semester === "number") {
                                sem = this.ensureSemester(semester);
                            }
                            else {
                                throw new Error("\""+Grade.name+"\" could not be searched, because the given `semester` parameter is left undefined, "
                                    +"while the given `subject` is a string and the given `module` is undefined, "
                                    +"which isn't sufficient information to properly determine what "
                                    +"\"semester"+Grade.gradePathSeparator+"unclassified module"+Grade.gradePathSeparator+"subject\" path "
                                    +"the grade to find belongs to. In this case, `semester` should be given a number or a Semester object."
                                );
                            }

                            mod = sem.unclassifiedModule;
                            subj = this.ensureSubject(subj, mod);
                        }
                    }

                    for (const g of this.disabledGrades) {
                        if (
                            grade instanceof Grade
                            ? g.equals(grade)
                            : (
                                g.grade === grade
                                &&
                                g.subject === subj
                                &&
                                g.module === mod
                                &&
                                g.semester === sem
                                &&
                                (coef && g.coef === coef)
                                &&
                                (title && g.title === title)
                                &&
                                (isSim && g.isSim === isSim)
                                &&
                                (classAvg && g.classAvg === classAvg)
                                &&
                                (prof && g.prof === prof)
                                &&
                                (date && g.date === date)
                                &&
                                (id && g.id === id)
                            )
                        ) return g
                    }

                    throw new Error(
                        "The Grade with the following informations is not amongst the disabled Grades known to this "+ECAMDashboard.name+":"
                        +"\n- title: "+title
                        +"\n- grade: "+grade
                        +"\n- coef: "+coef
                        +"\n- date: "+date
                        +"\n- sem\\mod\\subj: "+subject
                        +"\n- isSim: "+isSim
                        +"\n- classAvg: "+classAvg
                        +"\n- prof: "+prof
                        +"\n- id: "+id
                    );
                }




                // MARK: hasGrade()
                /**
                 * Checks if a {@link Grade} is known to ***this*** {@link ECAMDashboard} under the given informations.
                 * 
                 * @param {Grade|number}    grade           The value of the {@link Grade} (or the {@link Grade} itself), a number no greater than 100, as a %.
                 * @param {Subject|string}  subject         The {@link Subject} (or its name) of the {@link Grade}. If a string is given, the `semester` parameter MUST be non-undefined.
                 * @param {Module|string}   [module]        The {@link Module} (or its name) of the {@link Grade}. If undefined is given, the unclassified {@link Module} of the semester will be used.
                 * @param {Semester|number} [semester]      The {@link Semester} (or its number) of the {@link Grade}. MUST be non-undefined if a string is given to the `subject` parameter.
                 * @param {number}          [coef]          Value of the coefficient of the {@link Grade} in its {@link Subject}, a positive float number no greater than 100, as a %.
                 * @param {string}          [title=" — "]   The title of the {@link Grade}.
                 * @param {boolean}         [isSim=false]   `true` if the {@link Grade} is simulated, `false` otherwise. 
                 * @param {number}          [classAvg]      Value of the class' average of the {@link Grade}, a positive float number no greater than 100, as a %.
                 * @param {string}          [prof=" — "]    Name of the teacher.s who published the {@link Grade} (default when no teacher was given: " — ")
                 * @param {string}          [date=" — "]    Date of publication of ***this*** {@link Grade} entered by the administration (default when no date was given: " — ").
                 * @param {number}          [id]            A 17-digits *wannabe-unique* id number for a simulated {@link Grade}, built from the time stamp of its creation. 
                 * @param {boolean}         [enabled=true]  `true` if the {@link Grade} is enabled (so it counts in the calculation of the averages), `false` otherwise. 
                 * 
                 * @returns {boolean} `true` if a {@link Grade} exists in ***this*** {@link ECAMDashboard} under the given informations. `false` otherwise.
                 */
                hasGrade(grade, subject, module=undefined, semester=undefined, coef=undefined, title=undefined, isSim=undefined, classAvg=undefined, prof=undefined, date=undefined, id=undefined, enabled=undefined) {
                    try {
                        this.getGrade(
                            grade, 
                            subject,
                            module, 
                            semester, 
                            coef, 
                            title, 
                            isSim, 
                            classAvg, 
                            prof, 
                            date, 
                            id,
                            enabled
                        );
                        return true;
                    }
                    catch(e) { return false; }
                }


                // MARK: hasEnabledGrade()
                /**
                 * Checks if an enabled {@link Grade} is known to ***this*** {@link ECAMDashboard} under the given informations.
                 * 
                 * @param {Grade|number}    grade           The value of the {@link Grade} (or the {@link Grade} itself), a number no greater than 100, as a %.
                 * @param {Subject|string}  subject         The {@link Subject} (or its name) of the {@link Grade}. If a string is given, the `semester` parameter MUST be non-undefined.
                 * @param {Module|string}   [module]        The {@link Module} (or its name) of the {@link Grade}. If undefined is given, the unclassified {@link Module} of the semester will be used.
                 * @param {Semester|number} [semester]      The {@link Semester} (or its number) of the {@link Grade}. MUST be non-undefined if a string is given to the `subject` parameter.
                 * @param {number}          [coef]          Value of the coefficient of the {@link Grade} in its {@link Subject}, a positive float number no greater than 100, as a %.
                 * @param {string}          [title=" — "]   The title of the {@link Grade}.
                 * @param {boolean}         [isSim=false]   `true` if the {@link Grade} is simulated, `false` otherwise. 
                 * @param {number}          [classAvg]      Value of the class' average of the {@link Grade}, a positive float number no greater than 100, as a %.
                 * @param {string}          [prof=" — "]    Name of the teacher.s who published the {@link Grade} (default when no teacher was given: " — ")
                 * @param {string}          [date=" — "]    Date of publication of ***this*** {@link Grade} entered by the administration (default when no date was given: " — ").
                 * @param {number}          [id]            A 17-digits *wannabe-unique* id number for a simulated {@link Grade}, built from the time stamp of its creation. 
                 * 
                 * @returns {boolean} `true` if an enabled {@link Grade} exists in ***this*** {@link ECAMDashboard} under the given informations. `false` otherwise.
                 */
                hasEnabledGrade(grade, subject, module=undefined, semester=undefined, coef=undefined, title=undefined, isSim=undefined, classAvg=undefined, prof=undefined, date=undefined, id=undefined) {
                    return this.hasGrade(grade, subject, module, semester, coef, title, isSim, classAvg, prof, date, id, true)
                }


                // MARK: hasDisabledGrade()
                /**
                 * Checks if a disabled {@link Grade} is known to ***this*** {@link ECAMDashboard} under the given informations.
                 * 
                 * @param {Grade|number}    grade           The value of the {@link Grade} (or the {@link Grade} itself), a number no greater than 100, as a %.
                 * @param {Subject|string}  subject         The {@link Subject} (or its name) of the {@link Grade}. If a string is given, the `semester` parameter MUST be non-undefined.
                 * @param {Module|string}   [module]        The {@link Module} (or its name) of the {@link Grade}. If undefined is given, the unclassified {@link Module} of the semester will be used.
                 * @param {Semester|number} [semester]      The {@link Semester} (or its number) of the {@link Grade}. MUST be non-undefined if a string is given to the `subject` parameter.
                 * @param {number}          [coef]          Value of the coefficient of the {@link Grade} in its {@link Subject}, a positive float number no greater than 100, as a %.
                 * @param {string}          [title=" — "]   The title of the {@link Grade}.
                 * @param {boolean}         [isSim=false]   `true` if the {@link Grade} is simulated, `false` otherwise. 
                 * @param {number}          [classAvg]      Value of the class' average of the {@link Grade}, a positive float number no greater than 100, as a %.
                 * @param {string}          [prof=" — "]    Name of the teacher.s who published the {@link Grade} (default when no teacher was given: " — ")
                 * @param {string}          [date=" — "]    Date of publication of ***this*** {@link Grade} entered by the administration (default when no date was given: " — ").
                 * @param {number}          [id]            A 17-digits *wannabe-unique* id number for a simulated {@link Grade}, built from the time stamp of its creation. 
                 * 
                 * @returns {boolean} `true` if a disabled {@link Grade} exists in ***this*** {@link ECAMDashboard} under the given informations. `false` otherwise.
                 */
                hasDisabledGrade(grade, subject, module=undefined, semester=undefined, coef=undefined, title=undefined, isSim=undefined, classAvg=undefined, prof=undefined, date=undefined, id=undefined) {
                    return this.hasGrade(grade, subject, module, semester, coef, title, isSim, classAvg, prof, date, id, false)
                }



                // MARK: enableGrades()
                /**
                 * Enables the given {@link Grade}.s.
                 * @param  {...Grade} grades The {@link Grade}.s to enable.
                 */
                enableGrades(...grades) {
                    for (const grade of grades) {
                        grade.enabled = true;
                        const index = this.disabledGrades.indexOf(grade);
                        this.disabledGrades.splice(index, 1)
                    }

                    return this;
                }


                // MARK: disableGrades()
                /**
                 * Disables the given {@link Grade}.s.
                 * @param  {...Grade} grades The {@link Grade}.s to disable.
                 */
                disableGrades(...grades) {
                    for (const grade of grades) {
                        grade.enabled = false;
                        this.disabledGrades.push(grade);
                    }

                    return this;
                }


                // MARK: toggleGrades()
                /**
                 * Enables every given disabled {@link Grade} and disables every given enabled {@link Grade}.
                 * @param  {...Grade} grades The {@link Grade}.s to switch from enabled to disabled or vice-versa.
                 */
                toggleGrades(...grades) {
                    for (const grade of grades) {
                        if (grade.enabled) {
                            this.disableGrades(grade);
                        }
                        else {
                            this.enableGrades(grade);
                        }
                    }
                }

            //#endregion 





            // MARK:     — Subjects
            //#region 






                // MARK: addSubject()
                /**
                 * Adds a new {@link Subject} to ***this*** {@link ECAMDashboard} inside the given {@link Module}.
                 * 
                 * @param {string}          subject         The name of the {@link Subject} to create inside the given {@link Module}.
                 * @param {Module|string}   [module]        The {@link Module} (or its name) the {@link Subject} to create will belong to. If the name is given, you must pass a value to the `semester` parameter.
                 * @param {Semester|number} [semester]      The {@link Semester} (or its number) the {@link Subject} to create will belong to. Mandatory if the `module` parameter was given a string.
                 * @param {number}          [coefficient]   The coefficient of the {@link Subject} to create. 100 by default.
                 * 
                 * @returns {Subject} The {@link Subject} that has been created.
                 * @throws {Error} If the given `subject` already exists in the targeted {@link Module}.
                 */
                addSubject(subject, module=undefined, semester=undefined, coefficient=undefined) {
                    let sem = semester;
                    let mod = module;

                    if (module instanceof Module) {
                        mod = module;
                    }
                    else if (typeof module === "string") {
                        if (semester !== undefined) {
                            sem  = this.ensureSemester(semester);
                            mod  = this.ensureModule(module, sem);
                        }
                        else {
                            throw new Error("\""+Subject.name+"\" could not be created, "
                                +"because the given `semester` parameter is left undefined, "
                                +"while the given `module` is a number, "
                                +"which isn't sufficient information to properly determine to what \"semester"+Grade.gradePathSeparator+"module\" path "
                                +"the subject should be added. In this case, `semester` should be given a number or a Semester object."
                            );
                        }
                    }
                    else {
                        if (semester !== undefined) {
                            sem = this.ensureSemester(semester);
                            mod = sem.unclassifiedModule;
                        }
                        else {
                            throw new Error("\""+Subject.name+"\" could not be created, "
                                +"because the given `semester` parameter is left undefined, "
                                +"while the given `module` is undefined, "
                                +"which isn't sufficient information to properly determine to what \"semester"+Grade.gradePathSeparator+"unclassified module\" path "
                                +"the subject should be added. In this case, `semester` should be given a number or a Semester object."
                            );
                        }
                    }


                    if (!this.hasSubject(subject, mod, sem)) {
                        const newSubj = new Subject(subject, mod, coefficient);

                        this.subjects.push(newSubj);

                        return newSubj;
                    }

                    throw new Error(
                        "The "+Subject.name+" could not be created, as another exists under the same name: "
                        +"\n- semester: "+(semester instanceof Semester ? semester.number : (semester === undefined ? (module instanceof Module ? module.semester : undefined) : semester))
                        +"\n- module: "+(module instanceof Module ? module.name : module)
                        +"\n- name: "+subject
                        +"\n- coef: "+coefficient
                    )
                }



                // MARK: getSubject()
                /**
                 *
                 * @param {Subject|string} subject The name of the {@link Subject} to find.
                 * @param {Module | string | undefined} [module=undefined] Name of the module of the subject to search.
                 * @param {Semester | number | undefined} [semester=undefined] Number of the seemester of the subject to search.
                 * @returns {Subject}
                 * @throws {Error} If the subject is not known to ***this*** {@link ECAMDashboard}.
                 */
                getSubject(subject, module=undefined, semester=undefined) {
                    if (module instanceof Module)       return module.getSubject(subject);
                    if (module !== undefined)           return this.getModule(module, semester).getSubject(subject);
                    if (semester instanceof Semester)   return semester.getSubject(subject);
                    if (semester !== undefined)         return this.getSemester(semester).getSubject(subject);

                    for (const subj of this.subjects) {
                        if (subject instanceof Subject ? subj.equals(subject) : subj.name == subject) {
                            return subj;
                        }
                    }

                    throw new Error("Subject of name \""+subject+"\" is not known to this "+ECAMDashboard.name+".");
                }


                
                // MARK: hasSubject()
                /**
                 *
                 * @param {Subject|string} subject The {@link Subject} containing the same informations as the {@link Subject} to find, or its name. If giving its name, you may give next the name of its module and the number of its semester for more precisions.
                 * @param {Module | string | undefined} [module=undefined] Name of the module of the subject to search.
                 * @param {Semester | number | undefined} [semester=undefined] Number of the seemester of the subject to search.
                 * @returns {boolean}
                 */
                hasSubject(subject, module=undefined, semester=undefined) {

                    try {
                        this.getSubject(subject, module, semester);
                        return true;
                    }
                    catch(e) {
                        return false;
                    }
                }



                // MARK: ensureSubject()
                /**
                 * Tries to get the {@link Subject} corresponding to the given {@link Subject} (or its name),
                 * and if it does not exits, create it and return it.
                 * 
                 * @param {Subject|string}    subject                   The {@link Subject} (or its name) to find/create in the data of ***this*** {@link ECAMDashboard}.
                 * @param {Module|string}     module                    The {@link Module} (or its name) to which should belong the {@link Subject} to find/create.
                 * @param {Semester|number}   [semester]                The {@link Semester} (or its number) to which should belong the {@link Subject} to find/create.
                 * @param {number|undefined}  [coefficient=undefined]   The coefficient of the {@link Subject} to find/create. If the {@link Subject} did exist but the given coefficient does not match the current {@link Subject}'s coefficient, modify the {@link Subject}'s coefficient to make them match.
                 * 
                 * @returns {Subject} The {@link Subject} in the data of ***this*** {@link ECAMDashboard}, whether it was found or created.
                 */
                ensureSubject(subject, module, semester, coefficient=undefined) {
                    try {
                        const subj = this.getSubject(subject, module, semester);
                        if (coefficient) if (subj.coef != coefficient) subj.coef = coefficient;
                        return subj;
                    }
                    catch (e) {
                        const subj = this.addSubject(subject instanceof Subject ? subject.name : subject, module, semester, coefficient)
                        return subj;
                    }
                }

            //#endregion 





            // MARK:     — Modules
            //#region 






                // MARK: addModule()
                /**
                 * Adds a {@link Module} to the backend of ***this*** {@link ECAMDashboard} inside the given {@link Semester}.
                 * 
                 * @param {string}          module      The name of the {@link Module} to create.
                 * @param {Semester|number} [semester]  The {@link Semester} (or its number) that will contain the created {@link Module}. If left undefined, the {@link ECAMDashboard.semester0 unknown Semester} will be used instead.
                 * 
                 * @returns The {@link Module} created.
                 * @throws {Error} If the name of the {@link Module} to create is already taken by another {@link Module} of the same {@link Semester}.
                 */
                addModule(module, semester) {
                    const sem = this.ensureSemester(semester !== undefined ? semester : this.semester0);

                    if (!this.hasModule(module, sem)) {
                        const newMod = new Module(module, sem);
                        this.modules.push(newMod);
                        return newMod;
                    }

                    throw new Error("The \""+module+"\" "+Module.name+" could not be created in the "+sem+th(sem.number)+" "+Semester.name+", as another one exists under the same name.")
                }



                // MARK: getModule()
                /**
                 * Gets the {@link Module} corresponding to the given informations.
                 *
                 * @param {Module|string}       module      The {@link Module} (or its name) to find inside the given {@link Semester} (or its number) IF GIVEN, otherwise inside ***this*** {@link ECAMDashboard}'s backend.
                 * @param {Semester | number}   [semester]  The {@link Semester} (or its number) in which the given {@link Module} (or its name) should be found.
                 * 
                 * @returns {Module} The found {@link Module}.
                 * @throws {Error} If the module is not known to ***this*** {@link ECAMDashboard} or to the given {@link Semester} if given.
                 */
                getModule(module, semester=undefined) {
                    if (semester instanceof Semester)   return semester.getModule(module);
                    if (semester !== undefined)         return this.getSemester(semester).getModule(module);

                    for (const mod of this.modules) {
                        if (module instanceof Module ? mod.equals(module) : mod.name == module) {
                            return mod;
                        }
                    }

                    throw new Error("The \""+module+"\" "+Module.name+" is not known to this "+ECAMDashboard.name+".");
                }



                // MARK: hasModule()
                /**
                 * Checks if a {@link Module} corresponding to the given informations exists.
                 *
                 * @param {Module|string}       module      The {@link Module} (or its name) to find inside the given {@link Semester} (or its number) IF GIVEN, otherwise inside ***this*** {@link ECAMDashboard}'s backend.
                 * @param {Semester | number}   [semester]  The {@link Semester} (or its number) in which the given {@link Module} (or its name) should be found.
                 * 
                 * @returns {boolean} `true` if the {@link Module} could be found in ***this*** {@link ECAMDashboard} or in the given {@link Semester} if given. `false` otherwise.
                 */
                hasModule(module, semester=undefined) {
                    try {
                        this.getModule(module, semester);
                        return true;
                    }
                    catch (e) { return false; }
                }



                // MARK: ensureModule()
                /**
                 * Tries to get the {@link Module} corresponding to the given informations,
                 * and if it does not exist, create it.
                 * 
                 * @param {Module|string}   module      The {@link Module} (or its name) to find/create in the data of ***this*** {@link ECAMDashboard}.
                 * @param {Semester|number} [semester]  The {@link Semester} (or its number) to which should belong the {@link Module} to find/create. In case the {@link Module} has to be created, but {@link Semester} was left undefined, it will be created in the {@link ECAMDashboard.semester0 unknown Semester}.
                 * 
                 * @returns {Module} The {@link Module} in the data of ***this*** {@link ECAMDashboard}, whether it was found or created.
                 */
                ensureModule(module, semester) {
                    try {
                        const mod = this.getModule(module, semester);
                        return mod;
                    }
                    catch (e) {
                        const mod = this.addModule(module instanceof Module ? module.name : module, semester !== undefined ? semester : this.semester0);
                        return mod;
                    }
                }



				// MARK: getModuleStats()
				/** 
                 * Gets the number of modules and the number of validated modules.
				 *
				 * @returns An object with the number of validated modules and the total of modules.
				 */
				getModuleStats() {
					let validated = 0, total = 0;

					Object.keys(this.moduleConfig).forEach(sem => {
						Object.keys(this.moduleConfig[Number(sem)]).forEach(moduleName => {
                            const mod = this.getModule(moduleName, Number(sem));
							const nbGrades  = mod.grades.length;
							const average   = mod.average;

							if (average != 0 && nbGrades > 0) total++;
							if (average >= 10) validated++;
						});
					});

					return { validated, total };
				}

            //#endregion 





            // MARK:     — Semesters
            //#region 






                // MARK: addSemester()
                /**
                 * Adds a {@link Semester} from the given informations to ***this*** {@link ECAMDashboard}.
                 * 
                 * @param {Semester|number} semester The {@link Semester} to add to ***this*** {@link ECAMDashboard}, or the number of the {@link Semester} to create in ***this*** {@link ECAMDashboard}.
                 * 
                 * @returns {Semester} The added/created {@link Semester}.
                 * @throws {Error} If a {@link Semester} exists in ***this*** {@link ECAMDashboard} with the same number as the {@link Semester} to add/create.
                 */
                addSemester(semester) {
                    if (!this.hasSemester(semester)) {
                        const newSem = semester instanceof Semester ? semester : new Semester(semester);
                        this.semesters[newSem.number] = newSem;
                        return newSem;
                    }

                    throw new Error(
                        "The "+semester+th(semester instanceof Semester ? semester.number : semester)+" "+Semester.name
                        +" could not be created, as another exists under the same number."
                    );
                }



                // MARK: getSemester()
                /**
                 * Gets the {@link Semester} corresponding to the given informations from ***this*** {@link ECAMDashboard}.
                 *
                 * @param {Semester|number} semester The {@link Semester} (or its number) to get from this {@link ECAMDashboard}.
                 * 
                 * @returns {Semester} The found {@link Semester}.
                 * @throws {Error} If no {@link Semester} could be found under the given informations in ***this*** {@link ECAMDashboard}.
                 */
                getSemester(semester) {
                    for (const sem of this.semesters) {
                        if (sem) if (semester instanceof Semester ? sem.equals(semester) : sem.number == semester) {
                            return sem;
                        }
                    }

                    throw new Error(
                        "Semester n°"+semester+" is not known to this "+ECAMDashboard.name+"."
                    );
                }



                // MARK: hasSemester()
                /**
                 * Checks if a {@link Semester} exists under the given informations in ***this*** {@link ECAMDashboard}.
                 * 
                 * @param {Semester|number} semester The {@link Semester} (or its number) to get from this {@link ECAMDashboard}.
                 * 
                 * @returns {boolean} `true` if the informations matches that of a {@link Semester} in ***this*** {@link ECAMDashboard}. `false` otherwise.
                 */
                hasSemester(semester) {
                    try {
                        this.getSemester(semester);
                        return true;
                    }
                    catch(e) { return false; }
                }



                // MARK: ensureSemester()
                /**
                 * Tries to get the {@link Semester} corresponding to the given {@link Semester} (or its number),
                 * and if it does not exits, create it and return it.
                 * 
                 * @param {Semester|number} semester The {@link Semester} (or its number) to find/create in the data of ***this*** {@link ECAMDashboard}.
                 * @returns {Semester} The {@link Semester} in the data of ***this*** {@link ECAMDashboard}, whether it was found or created.
                 */
                ensureSemester(semester) {
                    try {
                        const sem = this.getSemester(semester)
                        return sem
                    }
                    catch (e) {
                        const sem = this.addSemester(semester)
                        return sem
                    }
                }

            //#endregion 


        //#endregion 






        //#region — Frontend





            // MARK: initCSS()
            /**
             * Inserts a CSSSyleSheet in the document, initializing all the CSS classes needed for ***this*** {@link ECAMDashboard}.
             */
            initCSS() {





                //#region =======  STYLES  CSS  ========

                    let styles = ``;





                    //#region -DASHBOARD   _________________________

                        styles += `
                            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
                            @import url('https://fonts.googleapis.com/css2?family=Rubik+Glitch&display=swap');
                            @import url('https://fonts.googleapis.com/css2?family=Jura:wght@300..700&display=swap');

                            * {
                                box-sizing: border-box;
                            }

                            html {
                                font-family: sans-serif;
                                -ms-text-size-adjust: 100%;
                                -moz-text-size-adjust: 100%;
                                -webkit-text-size-adjust: 100%;
                            }

                            body, div, dl, dt, dd, ul, ol, li, h1, h2, h3, h4, h5, h6, pre, form, fieldset, input, textarea, p, blockquote, th, td {
                                margin: 0;
                                padding: 0;
                            }

                            .ecam-dash {
                                display: flex;
                                flex-direction: column;
                                justify-content:center;
                                align-items: center;
                                width: 97%;
                                margin: 20px 1.5% 0px 1.5%;
                                color: #1a1a1a;
                                font-family: 'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
                                /* font-family: "Jura", sans-serif;
                                font-optical-sizing: auto;
                                font-style: normal; */
                            }

                            table {
                                border-collapse: collapse;
                                border-spacing: 0;
                            }


                            .offline-mode-title    { display: flex; justify-content: center; align-items: center; text-align: center; height: 60px; font-size: 50px; letter-spacing: 0.23em; font-family: "Rubik Glitch", system-ui; opacity: 0; transition: all 1s ease; }
                            .offline-mode-title.show    { opacity: 1; }
                            .offline-mode-subtitle { display: flex; justify-content: center; align-items: center; text-align: center; font-size: 17px; margin-bottom: 30px; opacity: 0; transition: all 1s ease; }
                            .offline-mode-subtitle.show { opacity: 1; }

                            #dash-header { display: flex; justify-content: space-between; align-items: center; padding: 30px 40px; margin-bottom: 15px; width: 100%; background: linear-gradient(135deg, #5b62bf 0%, #2A2F72 100%); color: white; border-radius: 20px; box-shadow: 3px 5px 5px 0px #00000042; }
                            .dash-title { display: flex; justify-content: center; align-items: center; gap: 5px; font-size: 28px; font-weight: 700; margin: 0; }
                            .dash-title-text  {  }
                            .patch-notes-link { display: flex; justify-content: center; align-items: center; gap: 5px; cursor: pointer; color: inherit; }
                            .dash-subtitle { font-size: 16px; opacity: 95%; padding: 5px 0px; background: transparent; color: white; }

                            .currently-loading      { display: flex; justify-content: center; align-items: center; height: 100px; width: 100px; min-height: 100px; min-width: 100px; position: fixed; bottom: 30px; right: -100px; opacity: 0%; z-index: 1500; transition: opacity 0.2s ease; }
                            .currently-loading.show { right: 30px; opacity: 100%; }
                            .loading-symbol         { position: absolute; top: 100px; right: 100px; height: 100px; width: 100px; clip-path: circle(20px); background: #594a8fe0; offset-path: circle(50px); offset-distance: var(--offset-offset); }
                            .loading-symbol.blur    { backdrop-filter: blur(2px); }
                            .loading-symbol.show    { animation: loading 1s infinite; }
                            @keyframes loading  { from {offset-distance: var(--offset-offset)} to {offset-distance: calc(var(--offset-offset) + 100%)} }

                            .new-user-notif     { display: flex; justify-content: center; align-items: center; width: 0; height: 0; position: relative; right: 296px; top: -22px; border-radius: 20px; text-align: center; cursor: pointer; user-select: none; z-index: 301; transition: all 0.3s ease; --hoveringElem-amp: 5px; animation: hoveringElem 2s infinite alternate ease-in-out; --arrow-join: round; }
                            .new-user-notif-text    { min-width: 450px; min-height: 53px; padding: 10px; background: #00037b; outline: 3px solid; border-radius: 20px; font-size: 23px; text-wrap-mode: wrap; line-height: 24px; z-index: 10; }
                            .new-user-notif-arrow       { width: 0px; height: 0px; position: relative; transition: all 0.5s ease }
                            .new-user-notif-arrow-svg        { width: 0; height: 0; min-width: 210px; min-height: 70px; }
                            .new-user-notif-arrow-path       { animation: hoveringArrow 2s infinite alternate ease-in-out; }
                            .new-user-notif-arrow-path.outside   { fill: none; stroke: #ffffff; stroke-width: 15px; stroke-linejoin: var(--arrow-join); }
                            .new-user-notif-arrow-path.inside    { fill: none; stroke: #00037b; stroke-width: 8px;  stroke-linejoin: var(--arrow-join); }
                            @keyframes hoveringArrow { from { d: path('M 0 30 c 10,59, 134,90, 165,16 m -19,3 l 21,-6 l 8,18'); } to { d: path('M 0 30 c 23,67, 156,87, 178,0 m -23,8 l 25,-15 l 13,22'); } }

                            .focus-notif-fullscreen-effect   { position: fixed; width: 100%; height: 100%; right: 0px; top: 0px; background: black; overflow: clip; opacity: 0%; z-index: 8; transition: all 0.5s ease; }
                            .focus-notif-fullscreen-effect.focus { opacity: 60%; }
                        `;


                        //#region -Buttons
                            styles += `
                                .lang-btn           { border: 2px solid #000000ff; background: #6f79ff; border-radius: 18px; width: 36px; height: 36px; }
                                .lang-btn.active    { border: 2px solid #ceefffff; }
                                .lang-btn:hover     { border: 2px solid #afe4ffff; background: #a6acff; }
                            `;


                            //#region -over header buttons

                                styles += `

                                    .over-header-btns                   { display: flex; flex-direction: row; justify-content: flex-end; align-items: center; position: relative; height: 0px; width: 95%; top: 0px; gap: 8px; color: white; }
                                    .over-header-btn                            { display: flex; justify-content: center; align-items: center; border-radius: 20px; position: relative; transition: all 0.2s ease; height: 40px; cursor: pointer; user-select: none; text-decoration: none; text-wrap-mode: nowrap; overflow: clip; }
                                `;


                                // MARK: help buttons
                                styles += `
                                    .over-header-help-btns                  { display: flex; flex-direction: column; justify-content: flex-end; align-items: center; /* z-index: 301; */ }


                                    .over-header-btn.how-to-use-btn                 { justify-content: center;  background: #0059ad; width: 40px; padding-left: 0px;  font-size: 20px; outline: 3px solid #c022ff; border: none; color: inherit; }
                                    .over-header-btn.how-to-use-btn:hover           { outline-color: white; background: #2888e2; }
                                    .over-header-btn.how-to-use-btn.open            { outline-color: white; }

                                    .over-header-how-to-use-btns                        { display: flex; justify-content: flex-end; align-items: center; gap: 9px; width: 0; height: 0; position: relative; top: 20px; right: -70px; opacity: 0%; z-index: 6; transition: all 0.2s ease; }
                                    .over-header-how-to-use-btns.open                   { top: 35px; opacity: 100%; }

                                    .over-header-btn.help                                   { background: #0059ad; outline: 2px solid #c022ff; box-shadow: 5px 7px 6px 0px black; padding: 0px 10px; font-size: 15px; border: none; color: inherit; }
                                    .over-header-btn.help:hover                             { background: #1672c9; outline-color:     #ffffff; box-shadow: 7px 9px 6px 2px black; }
                                    .over-header-btn.help:focus                             { background: #1672c9; outline-color:     #ffffff; box-shadow: 7px 9px 6px 2px black; }

                                    .over-header-btn.help.doc-btn                               {  }
                                    .over-header-btn.help.doc-btn.fr                            { width: 180px; }
                                    .over-header-btn.help.doc-btn.fr::before                    { content: "Voir documentation"; }
                                    .over-header-btn.help.doc-btn.en                            { width: 180px; }
                                    .over-header-btn.help.doc-btn.en::before                    { content: "See documentation"; }

                                    .over-header-btn.help.keybinds-btn                          {  }
                                    .over-header-btn.help.keybinds-btn.fr                       { width: 180px; }
                                    .over-header-btn.help.keybinds-btn.fr::before               { content: "Raccourcis clavier ⌨️"; }
                                    .over-header-btn.help.keybinds-btn.en                       { width: 190px; }
                                    .over-header-btn.help.keybinds-btn.en::before               { content: "Keyboard shortcuts ⌨️"; }

                                    .over-header-btn.help.tuto-btn                              { font-weight: 700; }
                                    .over-header-btn.help.tuto-btn.fr                           { width: 168px; }
                                    .over-header-btn.help.tuto-btn.fr::before                   { content: "Démarrer tutoriel ▶︎"; }
                                    .over-header-btn.help.tuto-btn.en                           { width: 135px; }
                                    .over-header-btn.help.tuto-btn.en::before                   { content: "Start tutorial ▶︎"; }

                                    .over-header-btn.help.first-steps-btn                       { font-weight: 700; }
                                    .over-header-btn.help.first-steps-btn.fr                    { width: 168px; }
                                    .over-header-btn.help.first-steps-btn.fr::before            { content: "► Premiers pas ◄"; }
                                    .over-header-btn.help.first-steps-btn.en                    { width: 135px; }
                                    .over-header-btn.help.first-steps-btn.en::before            { content: "► First steps ◄"; }
                                `;



                                // MARK: settings button
                                styles += `
                                    .over-header-btn.settings-btn           { justify-content: center;  background: #0059ad; width: 40px; padding-left: 0px;  font-size: 20px; outline: 3px solid #c022ff; border: none; color: inherit; z-index: 5; }
                                    .over-header-btn.settings-btn:hover     { outline-color: white; background: #2888e2; }
                                    .over-header-btn.settings-btn.open      { outline-color: white; }
                                `;



                                // MARK: issues buttons
                                styles += `
                                    .over-header-report-btns                { display: flex; flex-direction: row; justify-content: flex-end; align-items: center; }


                                    .over-header-btn.issue.issue-btn                { justify-content: center;     background: #6e00ad; width: 40px;                padding-left: 6px;  font-size: 20px; outline: 3px solid #c022ff; border: none; color: inherit; z-index: 5; }
                                    .over-header-btn.issue.issue-btn:focus          { outline: 3px solid white; }
                                    .over-header-btn.issue.issue-btn:hover          { outline: 3px solid white;    background: #8b15cf; }
                                    .over-header-btn.issue.issue-btn.open           { outline: 3px solid white; }
                                    .over-header-btn.issue.mail-info                { justify-content: flex-start; background: #005f10; width: 39px; right: -156px; padding-left: 10px; font-size: 15px; outline: 2px solid #ffffff; border: none; color: white;   z-index: 1; }
                                    .over-header-btn.issue.share-config             { justify-content: flex-start; background: #00569d; width: 39px; right: -117px; padding-left: 10px; font-size: 15px; outline: 2px solid #ffffff; border: none; color: white;   z-index: 2; }
                                    .over-header-btn.issue.suggest-idea             { justify-content: flex-start; background: #009d40; width: 39px; right: -78px;  padding-left: 10px; font-size: 15px; outline: 2px solid #ffffff; border: none; color: white;   z-index: 3; }
                                    .over-header-btn.issue.report-issue             { justify-content: flex-start; background: #ad0000; width: 39px; right: -40px;  padding-left: 10px; font-size: 15px; outline: 2px solid #ffffff; border: none; color: white;   z-index: 4; }

                                    .over-header-btn-mail-info-text             { color: white; transition: all 0.5s ease; }
                                    .over-header-btn-mail-info-text.lighten     { animation: overHeaderBtnMailInfoText 1.5s ease; }
                                    .over-header-btn-copied-cue                 { background: #555555; color: white; font-size: 17px; position: relative; left: -158px; top: -20px; opacity: 0%; }
                                    .over-header-btn-copied-cue.show            { animation: overHeaderBtnCopiedCue 1.5s ease; }
                                    @keyframes overHeaderBtnCopiedCue           { 0% {top: -20px; opacity: 0%;} 20% {top: 0px; opacity: 100%;} 50% {top: 0px; opacity: 100%} 100% {top: 20px; opacity: 0%;} }
                                    @keyframes overHeaderBtnMailInfoText        { 0% {color: white;} 20% {color: #ffffff75;} 50% {color: #ffffff75;} 100% {color: white;} }

                                    .over-header-btn.issue.mail-info.fr.open            { width: 337px; right: -685px; box-shadow: 5px 7px 6px 0px black; }
                                    .over-header-btn.issue.share-config.fr.open         { width: 557px; right: -640px; box-shadow: 5px 7px 6px 0px black; }
                                    .over-header-btn.issue.suggest-idea.fr.open         { width: 391px; right: -261px; box-shadow: 5px 7px 6px 0px black; }
                                    .over-header-btn.issue.report-issue.fr.open         { width: 234px; right: -40px;  box-shadow: 5px 7px 6px 0px black; }

                                    .over-header-btn.issue.mail-info.en.open            { width: 330px; right: -580px; box-shadow: 5px 7px 6px 0px black; }
                                    .over-header-btn.issue.share-config.en.open         { width: 455px; right: -530px; box-shadow: 5px 7px 6px 0px black; }
                                    .over-header-btn.issue.suggest-idea.en.open         { width: 329px; right: -215px; box-shadow: 5px 7px 6px 0px black; }
                                    .over-header-btn.issue.report-issue.en.open         { width: 191px; right: -40px;  box-shadow: 5px 7px 6px 0px black; }


                                    .over-header-btn.issue.mail-info.open:hover          { color: #b8d7ff; outline-color: teal; box-shadow: 7px 9px 6px 2px black; }
                                    .over-header-btn.issue.share-config.open:hover       { color: #b8d7ff; outline-color: teal; box-shadow: 7px 9px 6px 2px black; }
                                    .over-header-btn.issue.suggest-idea.open:hover       { color: #b8d7ff; outline-color: teal; box-shadow: 7px 9px 6px 2px black; }
                                    .over-header-btn.issue.report-issue.open:hover       { color: #b8d7ff; outline-color: teal; box-shadow: 7px 9px 6px 2px black; }

                                    .over-header-btn.issue.mail-info.open:focus          { color: #b8d7ff; outline-color: teal; box-shadow: 7px 9px 6px 2px black; }
                                    .over-header-btn.issue.share-config.open:focus       { color: #b8d7ff; outline-color: teal; box-shadow: 7px 9px 6px 2px black; }
                                    .over-header-btn.issue.suggest-idea.open:focus       { color: #b8d7ff; outline-color: teal; box-shadow: 7px 9px 6px 2px black; }
                                    .over-header-btn.issue.report-issue.open:focus       { color: #b8d7ff; outline-color: teal; box-shadow: 7px 9px 6px 2px black; }
                                `;

                            //#endregion




                            // MARK: -other buttons
                            styles += `

                                .header-actions                 { display: flex; gap: 12px; }
                                .config-btns-container          { display: flex; flex-direction: column; }
                                .btn                                { display: flex; justify-content: center; align-items: center; border-radius: 10px; border: none; font-weight: 600; cursor: pointer; transition: all 0.2s ease; font-size: 14px; }
                                .btn-edit-mode:hover:not(:disabled) { transform: scale(0.95); background: linear-gradient(135deg, #7d92eeff 0%, #8e5ebeff 100%); }
                                .btn-edit-mode                      { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; display: grid; width: 126px; height: 108px; transition: all 0.2s ease }
                                .btn-edit-mode.on                   { transform: scale(0.95); box-shadow: inset 0px 0px 6px 4px #ffffff; }
                                .btn-export                         { background: white; color: #666; width: 140px; height: 50px; margin-bottom: 8px; }
                                .btn-import                         { background: white; color: #666; width: 140px; height: 50px; z-index: 1; }
                                .btn-export:hover                   { background: white; border: 1px solid #667eea; color: #667eea; transform: scale(0.95); box-shadow: 3px 5px 5px 0px #00000042; }
                                .btn-import:hover                   { background: white; border: 1px solid #667eea; color: #667eea; transform: scale(0.95); box-shadow: 3px 5px 5px 0px #00000042; }
                                .btn-icon                           { font-size: 20px; margin-bottom: 2px }
                                .btn:disabled                       { opacity: 50%; cursor: not-allowed; }
                            `;

                        //#endregion





                        //MARK: -settings
                        styles += `

                            .settings-modal-container   { display: flex; justify-content: center; align-items: center; width: 100%; height: 100%; position: fixed; left: 0; top: 0; z-index: 1000; }
                            .settings-modal                 { display: flex; padding: 40px 30px; --modal-max-width: 1000px; --modal-max-height: 500px; overflow: auto; }
                            .settings-modal-body                { display: flex; flex-direction: column; width: 100%; }
                            .settings-row-family                    { display: flex; flex-direction: column; width: 100%; background: linear-gradient(90deg, #5c5c5c38 0%, transparent 50%); background-size: 200% 200%; background-position: 100% 100%; transition: all 0.3s ease; }
                            .settings-row-family.disabled           { background-position: 0% 100%; }
                            .settings-row                               { --padding-left: 0px; display: flex; justify-content: space-between; align-items: center; gap: 20px; background: linear-gradient(90deg, #5c5c5c5c 0%, transparent 50%); background-size: 200% 200%; background-position: 100% 100%; transition: all 0.3s ease; }
                            .settings-row.parent                        { --padding-left: 0px; background: none; }
                            .settings-row.child                         { --padding-left: 5px; margin-left: 20px; padding-left: var(--padding-left); border-left: 1px solid #80808073; border-top: 1px solid #80808073; border-top-left-radius: 15px; }
                            .settings-row.disabled                      { background-position: 0% 100%; opacity: 80%; padding-left: calc(5px + var(--padding-left)); }
                            .settings-text                                  { display: flex; flex-direction: column; gap: 8px; padding: 13px 0px; }
                            .settings-checkbox                              { zoom: 130%; }

                        `;


                        //MARK: keybinds
                        styles += `

                            .keyboard-shortcut-list-container   { display: flex; flex-direction: column; justify-content: center; align-items: center; width: 100%; height: 100%; position: fixed; left: 0; top: 0; z-index: 900; }
                            .keyboard-shortcut-list-modal           { display: flex; padding: 30px; overflow: auto; }

                            .keybinds-table-row     { height: var(--row-height); border-top: 1px solid black; }
                            .keybinds-table-cell        { padding: 15px 0px 15px 15px; }
                            .keybinds-table-cell.text       { border-right: 1px solid black; }

                        `;


                        //MARK: TUTOS
                        styles += `
                            .tuto-tip-notif-container   { display: flex; flex-direction: column; justify-content: center; align-items: center; position: relative; width: 0; height: 0; z-index: 10; opacity: 0; transform: scale(110%); --infinite-alternate-scale-up-scale: 100%; user-select: text; transition: all 0.3s ease;}
                            .tuto-tip-notif         { display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 15px; padding: 20px; background: linear-gradient( #5334ff 0%, #7a62ff 100%); border-radius: 7px; outline: 5px solid; color: white; font-size: 31px; line-height: 31px; text-align: center; --hoveringElem-amp: 10px; animation: focusBlinkAnimation 2s infinite alternate ease-in-out, hoveringElem 2s infinite alternate ease-in-out; transition: all 0.3s ease; }
                            .tuto-tip-notif:hover   { animation-play-state: running, paused; }

                            .tuto-tip-btns-container 	{ display: flex; flex-direction: column; justify-content: center; align-items: center; color: white; font-size: 28px; font-weight: 700; text-wrap-mode: nowrap; }
                            .tuto-tip-btns-container-header	{ display: flex; flex-direction: column; justify-content: center; align-items: center; text-wrap-mode: nowrap; width: 0; height: 0; }
                            .tuto-tip-btns-body				{ display: flex; flex-direction: column; justify-content: center; align-items: center; padding: 20px 10px; gap: 20px; overflow-x: visible; overflow-y: auto; }
                            .tuto-tip-btn						{ display: flex; justify-content: center; align-items: center; padding: 15px; outline: 2px solid white; border-radius: 10px; background: linear-gradient( #5334ff75 0%, #7a62ff75 100%); color: white; font-size: 26px; font-weight: 700; text-wrap-mode: nowrap; cursor: pointer; animation: none; animation-play-state: paused; transition: all 0.2s ease; }
                            .tuto-tip-btn:hover 				{ animation: focusBlinkAnimation 1s infinite alternate ease-in-out; transform: scale(101%); }

                            @keyframes focusBlinkAnimation  { from { filter: brightness(1); } to { filter: brightness(1.5) } }

                            .skip-tuto-btn          { display: flex; justify-content: center; align-items: center; padding: 10px; position: fixed; top: 45px; right: 20px; background: #4c84fde8; border-radius: 10px; color: white; font-size: 20px; text-decoration: underline; cursor: pointer; opacity: 0; z-index: 5000; transition: all 0.5s ease; }
                            .skip-tuto-btn::before      { content: "Skip tutorial"; }

                            .tuto-lang-btn-toggle-container	{ display: flex; justify-content: center; align-items: center; position: fixed; top: 48px; right: 200px; outline: 2px solid white; border-radius: 20px; width: 100px; height: 31px; overflow: clip; z-index: 12; opacity: 0; cursor: pointer; transition: all 0.5s ease; }
                            .tuto-lang-btn-toggle		{ display: flex; justify-content: space-evenly; align-items: center; padding: 10px; position: relative; min-width: 170px; height: 31px; background: linear-gradient(90deg, #3636ffc5 20%, #8e38ffc5 80%); transform: translateX(0px); transition: all 0.2s ease; }
                            .tuto-lang-btn-toggle.fr	{ transform: translateX(35px);  }
                            .tuto-lang-btn-toggle.en	{ transform: translateX(-35px); }
                        `;


                        // MARK: import menu
                        styles += `

                            .import-menu        { display: flex; justify-content: space-around; position: relative; right: 375px; top: 0; color: black; font-size: 15px; border-radius: 13px; height: 0; width: 0; opacity: 0%; z-index: 0; transition: all 0.2s ease; }
                            .import-menu.show   { top: 16px; opacity: 100%; }
                            .import-menu-body   { display: flex; justify-content: space-around; align-items: center; border-radius: 13px; background: white; box-shadow: 5px 4px 20px 0px #00000066; min-height: 60px; min-width: 540px; transition: all 0.2s ease; }
                            .import-menu-btn        { display: flex; justify-content: center; align-items: center; text-align: center; user-select: none; cursor: pointer; background: white; border-radius: 12px; border: 2px solid; height: 40px; width: 40%; padding: 5px; transition: all 0.2s ease; }
                            .import-menu-btn:hover  { background: #dddddd; }
                            .import-menu-btn.file   {  }
                            .import-menu-btn.clear  { width: 15%; }
                            .import-menu-btn.online {  }


                            .online-cfg-picker-menu-container   { display: flex; justify-content: center; align-items: center; width: 100%; height: 100%; position: fixed; left: 0; top: 0; z-index: 999; }
                            .online-cfg-picker-menu                 { display: flex; flex-direction: column; justify-content: flex-start; padding: 20px 35px; z-index: 1000; }
                            .online-cfg-picker-menu-header              { display: flex; justify-content: center; align-items: center; padding: 6px 0px; font-size: 15px; z-index: 1010; }

                            .online-cfg-picker-menu-body            { display: flex; flex-direction: row; overflow: auto; }
                            .online-cfg-picker-menu-body-content  { display: flex; flex-direction: row; justify-content: center; align-items: flex-start; width: 100%; height: 100%; min-width: 640px; min-height: 263px; padding: 5px 0px; }
                            .online-cfg-picker-menu-dir-tree            { display: flex; flex-direction: column; justify-content: center; align-items: center; width: 0px; color: black; margin: 0px 0px; border-radius: 16px; outline: 2px solid; background: white; overflow: clip; opacity: 0%; user-select: none; transition: all 0.2s ease; }
                            .online-cfg-picker-menu-dir-tree.show       { width: 150px; opacity: 100%; margin: 0px 5px; user-select: text; }
                            .online-cfg-picker-menu-dir-tree.section    { z-index: 1004; }
                            .online-cfg-picker-menu-dir-tree.year       { z-index: 1003; }
                            .online-cfg-picker-menu-dir-tree.prom       { z-index: 1002; }
                            .online-cfg-picker-menu-dir-tree.config     { z-index: 1001; }
                            .online-cfg-picker-menu-dir-tree-header         { display: flex; flex-direction: column; justify-content: center; align-items: center; width: 100%; overflow: clip; text-wrap-mode: nowrap; font-size: 20px; font-weight: 800; border-bottom-width: 2px; border-bottom-style: solid; padding: 5px; }
                            .online-cfg-picker-menu-dir-tree-header.section.fr::before  { content: "SECTION";   }
                            .online-cfg-picker-menu-dir-tree-header.prom.fr::before     { content: "PROMO";     }
                            .online-cfg-picker-menu-dir-tree-header.year.fr::before     { content: "ANNÉE";     }
                            .online-cfg-picker-menu-dir-tree-header.config.fr::before   { content: "CONFIG";    }
                            .online-cfg-picker-menu-dir-tree-header.section.en::before  { content: "SECTION";   }
                            .online-cfg-picker-menu-dir-tree-header.prom.en::before     { content: "PROM";      }
                            .online-cfg-picker-menu-dir-tree-header.year.en::before     { content: "YEAR";      }
                            .online-cfg-picker-menu-dir-tree-header.config.en::before   { content: "CONFIG";    }
                            .online-cfg-picker-menu-dir-tree-nb-cfgs        { display: flex; flex-direction: column; justify-content: center; align-items: center; width: 100%; overflow: clip; text-wrap-mode: nowrap; font-size: 15px; padding: 5px; }
                            .online-cfg-picker-menu-dir-tree-body           { display: flex; flex-direction: column; justify-content: center; align-items: center; height: calc(100% - 20px); width: 95%; }

                            .online-cfg-picker-menu-dir-card            { display: flex; flex-direction: column; justify-content: center; align-items: center; height: 40px; width: 90%; position: relative; border-radius: 16px; border: 2px solid; background: white; cursor: pointer; overflow: clip; padding: 5px; margin: 5px 0px; user-select: none; transition: all 0.3s ease; }
                            .online-cfg-picker-menu-dir-card.on         { width: 100%; border-radius: 16px; background: #b9beff; }
                            .online-cfg-picker-menu-dir-card:hover      { transform: scale(95%); background: #dddddd; }
                            .online-cfg-picker-menu-dir-card.on:hover   { transform: scale(95%); background: #dbddff; }

                        `;


                        // MARK: main average card
                        styles += `
                            .main-average-card { display: flex; align-items: center; justify-content: space-between; width: 100%; height: 104px; background: linear-gradient(135deg, #ffffff 30%, #514ba2ff 75%); border-radius: 20px; padding: 30px; margin-bottom: 15px; }

                            .average-display { display: flex; align-items: baseline; gap: 10px; }
                            .average-number     { font-size: 48px; font-weight: 800; -webkit-text-fill-color: #2A2F72; padding-top: 9px; }
                            .average-label      { font-size: 18px; color: #666; font-weight: 500; }
                            .average-stats { display: flex; gap: 30px; }
                            .stat-item { text-align: center; }
                            .stat-value { font-size: 24px; font-weight: 700; color: #c1a7ffff; }
                            .stat-label { font-size: 12px; color: #ffffff; text-transform: uppercase; letter-spacing: 0.5px; margin-top: 4px; }
                        `;


                        // MARK: new grades
                        styles += `
                            .new-grades-card                { display: flex; flex-direction: column; margin-top: 10px; margin-bottom: 25px; padding: 10px; gap:10px; width: 100%; border-radius: 16px; border: 4px solid #446dff; background: #e3e9ffff; box-shadow: 0px 0px 15px 5px #322bff87; scroll-margin: 105px; transition: box-shadow 0.3s ease}
                            .new-grades-card.myhighlight    { box-shadow: 0px 0px 20px 20px #322bff87; }
                            .new-grades-card.none           { border: 1px solid #446dff; background: #f7f9ffff; box-shadow: none; opacity: 80%; }
                            .new-grades-card-header         { display: flex; justify-content: space-between; align-items: center; margin: 5px 0px; }
                            .new-grades-card-header.none    { justify-content: center; }
                            .new-grades-card-title          { font-size: 20px; font-weight: 800; color: #2A2F72; margin-left: 25px; display:flex; align-items:center }
                            .new-grades-card-title.none     { font-size: 18px; font-weight: 700; }
                            .new-grades-content             { display: flex; flex-direction: column; gap: 20px; }
                            .new-grades-subject-card        { display: flex; flex-direction: column; border: 2px solid #c1a7ffff; border-radius: 12px; transition: border 0.3s ease; }
                            .new-grades-subject-card-title  { border: 2px solid #c1a7ffff; border-radius: 12px; margin: -2px -2px 5px -2px; font-size: 16px; font-weight: 600; background: #c1ceff; padding: 5px 0px 5px 10px; transition: border 0.3s ease, background 0.3s ease; }
                            .new-grades-subject-card.hover          { cursor: alias; border: 2px solid #dcccff; }
                            .new-grades-subject-card-title.hover    { cursor: alias; border: 2px solid #dcccff; background: #d7dfff; }
                            .new-grades-table               {  }
                            .new-grades-table-grades        {  }
                        `;


                        // MARK: notifs
                        styles += `

                            .update-available-notif     { display: flex; align-items: center; justify-content: space-evenly; border-radius: 10px; color: #dafaff; font-weight: 800; font-size: 17px; background: #6554ff; width: 95%; height: 70px; position:fixed; left:2.5%; right:0px; top:-75px; z-index: 400; box-shadow: 0 0 5px rgba(0,0,0,0.5); user-select: none; transition: all 0.5s ease; }
                            .update-available-notif.on  { top: 2px }
                            .update-available-notif-header  { display: flex; justify-content: center; align-items: center; width: 80%; font-size: 25px; gap: 15px; }
                            .update-available-notif-text        { display: flex; justify-content: center; align-items: center; }
                            .update-available-notif-patch-notes { display: flex; justify-content: center; align-items: center; padding: 5px; border: 2px solid; border-radius: 20px; }
                            .update-available-notif-btns    { display: flex; justify-content: space-between; align-items: center; flex-direction: row; width: 20%; }
                            .update-btn                     { display: flex; justify-content: center; align-items: center; border: 2px solid; border-radius: 14px; width: 80%; height: 30px; padding: 5px 15px; cursor:pointer; background: #007cffff; transition: all 0.3s ease; text-decoration: none; outline: none; color: inherit; }
                            .update-btn:focus               { color: #b8d7ff; width: 95%; height: 40px; font-size: 20px; }
                            .update-btn:hover               { color: #b8d7ff; width: 95%; height: 40px; font-size: 20px; }
                            .dismiss-update-btn             { display: flex; justify-content: center; align-items: center; border: 2px solid; border-radius: 14px; width: 80%; height: 30px; padding: 5px 15px; cursor:pointer; background: #ff00218f; transition: all 0.3s ease; }
                            .dismiss-update-btn:hover       { color: #b8d7ff; width: 95%; height: 40px; font-size: 20px; }

                            .new-grades-notif           { display: flex; align-items: center; justify-content: center; border-radius: 10px; color: #dafaff; font-weight: 800; font-size: 17px; background: #6554ff; width: 90%; height: 50px; cursor:pointer; position:fixed; left:5%; right:0px; top:-55px; z-index:299; box-shadow: 0 0 5px rgba(0,0,0,0.5); user-select: none; transition: all 0.5s ease; }
                            .new-grades-notif.on        { top:50px }

                            .temp-notif         { display: flex; justify-content: center; align-items: center; position: fixed; top: 0px; background: linear-gradient(180deg, #432eff 0%, #7060ff5d 100%); padding: 10px 30px; border-radius: 0px 0px 20px 20px; color: black; font-size: 20px; font-weight: 500; text-align: center; opacity: 0%; z-index: 2000; transition: all 1s ease; }
                            .temp-notif.show        { color: white; opacity: 100%; }
                            .temp-notif.fr::before      { content: "Tu ne peux pas sélectionner une carte de module ET une carte de sujet ! Ne mélange pas les sélections !" }
                            .temp-notif.en::before      { content: "You can't select a module card AND a subject card! Don't mix up the selections!" }

                            .new-indicator-container    { display: flex; width: 0; height: 0; position: relative; }
                            .new-indicator                  { --new-indicator-base-color: #008cff; --new-indicator-highlight-color: #81c6ff; display: flex; min-width: 10px; min-height: 10px; border-radius: 5px; background: var(--new-indicator-base-color); animation: newIndicator 1s alternate infinite ease; }
                            @keyframes newIndicator { from { background: var(--new-indicator-base-color); } to {background: var(--new-indicator-highlight-color);} }

                        `;


                        // MARK: semester filter
                        styles += `
                            .controls-bar       { display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; padding: 16px 20px; width: 100%; background: white; border-radius: 16px; border: 1px solid #e5e5e5; }
                            .filter-title       { border-radius: 20px; color: white; font-weight: 700; font-size: 14px; padding: 10px 15px; margin-right: 70%; margin-bottom: -15px; background: linear-gradient(45deg, #446dff 20%, #1222ff12 60%, #ffffff00 89%); position: relative; transition: all 0.2s ease; }
                            .filter-tabs        { display: flex; background: #f7f7f7; padding: 4px; border-radius: 12px; gap: 4px; height: 44px; }
                            .filter-tab         { display: flex; justify-content: center; padding: 10px 20px; background: transparent; border: none; border-radius: 8px; cursor: pointer; font-weight: 500; color: #666; transition: all 0.2s ease; font-size: 14px; width: 57px; }
                            .filter-tab:hover   { background: white; color: #333333ff; box-shadow: 3px 5px 5px 0px #00000042; transform: scale(110%); }
                            .filter-tab.active  { background: white; color: #667eeaff; box-shadow: 3px 5px 5px 0px #00000042; }
                        `;


                        // MARK: view mode buttons
                        styles += `
                            .view-toggle        { display: flex; align-items: center; justify-content: center; gap: 8px; padding: 4px; background: #f7f7f7; border-radius: 8px; }
                            .fold-toggle        { display: flex; align-items: center; justify-content: center; gap: 8px; height: 40px; width: 180px; background: #f7f7f7; outline: 1px solid; border-radius: 8px; font-size: 14px; font-weight: 500; cursor: pointer; user-select: none; transition: all 0.3s ease; }
                            .fold-toggle:hover  { background: white; box-shadow: 3px 5px 5px 0px #00000042; transform: scale(0.95); }
                            .fold-toggle.active { background: white; box-shadow: 3px 5px 5px 0px #00000042, inset 0px 0px 5px 2px #00000042; }
                            .fold-toggle.fr::after  { content: "Plier tous les modules" }
                            .fold-toggle.en::after  { content: "Fold all modules" }
                            .view-btn           { background: transparent; padding: 8px 12px; border: none; outline: 1px solid #adadad; border-radius: 6px; cursor: pointer; font-size: 18px; transition: all 0.2s ease; width: 48px; height: 40px; }
                            .view-btn:hover     { background: white; box-shadow: 3px 5px 5px 0px #00000042; transform: scale(0.95); }
                            .view-btn.active    { background: white; box-shadow: 3px 5px 5px 0px #00000042; outline-color: black; }
                        `;

                    //#endregion





                    //#region -DROP FIELDS __________________________
                        styles += `
                            .drop-field     { display: flex; flex-direction: column; justify-content: center; align-items: center; border-radius: 20px; overflow: clip; user-select: none; }
                        `;


                        // MARK: drop create fields
                        styles += `
                            .drop-field.create-module                           { position: fixed; top: 50px; right:0px; height: calc(100% - 100px); width: 0%; border: 2px dashed #7fc2ff; border-radius: 20px 0px 0px 20px; border-color: #7fc2ff00; background: #bdb8ff00; font-weight: 800; color: #7fc2ff00; z-index: 297; transition: all 0.2s ease; }
                            .drop-field.create-module.show                      { width: 15%; border-width: 2px 0px 2px 2px; border-color: #7fc2ff; color: #7fc2ff; background: #bdb8ff3d; }
                            .drop-field.create-module.hover                     { background: #d3d0ffce; }
                            .drop-field-create-module-plus                      { position: relative; font-size: 50px; transform: rotate( 0deg); transition: all 0.5s cubic-bezier(0, 1, 0.25, 1); }
                            .drop-field-create-module-plus.hover                { right: 4px; font-size: 90px; transform: rotate(-90deg); }
                            .drop-field-create-module-text                      { font-size: 25px; position: relative; overflow-x: clip; text-wrap-mode: nowrap; transition: all 0.5s cubic-bezier(0, 1, 0.25, 1); }
                            .drop-field-create-module-text.top                  { bottom:  10px; right:0px; }
                            .drop-field-create-module-text.bottom               { top:     10px; left: 0px; }
                            .drop-field-create-module-text.top.hover            { bottom:  30px; right:20px; font-size: 30px; }
                            .drop-field-create-module-text.bottom.hover         { top:     30px; left: 20px; font-size: 30px; }

                            .drop-field-create-module-text.top.fr::before       { content: "Créer un"; }
                            .drop-field-create-module-text.bottom.fr::after     { content: "nouveau module"; }
                            .drop-field-create-module-text.top.en::before       { content: "Create a"; }
                            .drop-field-create-module-text.bottom.en::after     { content: "new module"; }

                            .drop-field-create-module-hitbox                    { position: fixed; top: 50px; right:0px; height: calc(100% - 100px); width: 0%; border-radius: 20px 0px 0px 20px; transition: all 0.2s ease; }
                            .drop-field-create-module-hitbox.show               { width: 15%; border-width: 2px 0px 2px 2px; cursor: pointer; z-index: 298; }
                        `;


                        // MARK: drop remove fields
                        styles += `


                            .drop-field.remove-from-module                      { position: fixed; top: 50px; left:0px; height: calc(100% - 100px); width: 0%; border: 2px dashed #ff7f7f; border-radius: 0px 20px 20px 0px; border-color: #ff7f7f00; background: #ffb8b800; font-weight: 800; color: #ff7f7f00; z-index: 297; transition: all 0.2s ease; }
                            .drop-field.remove-from-module.show                 { width: 15%; border-width: 2px 2px 2px 0px; border-color: #ff7f7f; color: #ff7f7f; background: #ffb8b83d; cursor: pointer; }
                            .drop-field.remove-from-module.hover                     { background: #ffb8b8ce; }
                            .drop-field-remove-from-module-minus                     { position: relative; font-size: 50px; transition: all 0.5s cubic-bezier(0, 1, 0.25, 1); }
                            .drop-field-remove-from-module-minus.hover               { font-size: 90px; }
                            .drop-field-remove-from-module-text                      { font-size: 25px; position: relative; overflow-x: clip; text-wrap-mode: nowrap; transition: all 0.5s cubic-bezier(0, 1, 0.25, 1); }
                            .drop-field-remove-from-module-text.top                  { bottom:  10px; left: 0px; }
                            .drop-field-remove-from-module-text.bottom               { top:     10px; right:0px; }
                            .drop-field-remove-from-module-text.top.hover            { bottom:  30px; left: 20px; font-size: 30px; }
                            .drop-field-remove-from-module-text.bottom.hover         { top:     30px; right:20px; font-size: 30px; }

                            .drop-field-remove-from-module-text.top.fr::before       { content: "Enlever"; }
                            .drop-field-remove-from-module-text.bottom.fr::after     { content: "du module"; }
                            .drop-field-remove-from-module-text.top.en::before       { content: "Remove"; }
                            .drop-field-remove-from-module-text.bottom.en::after     { content: "from module"; }

                            .drop-field-remove-from-module-hitbox                    { position: fixed; top: 50px; left:0px; height: calc(100% - 100px); width: 0%; border-radius: 0px 20px 20px 0px; transition: all 0.2s ease; }
                            .drop-field-remove-from-module-hitbox.show               { width: 15%; border-width: 2px 2px 2px 0px; cursor: pointer; z-index: 298; }
                        `;


                        // MARK: drop insert fields
                        styles += `

                            .drop-field.insert-field.module                     { justify-content: flex-start; width: 98%; height: 4px; color: #9b9b9b00; opacity: 0%; border: 2px dashed #9b9b9bff; background: #bdb8ff3d; font-size: 25px; font-weight: 800; user-select: none; margin: 48px 0px; transition: all 0.2s ease; }
                            .drop-field.insert-field.module.show                { color: #9b9b9bff; border-color: #9b9b9bff; opacity: 50%;  border-width: 2px 0px; border-radius: 0px; height: 50px; margin: 25px 0px; }
                            .drop-field.insert-field.module.show.hover          { color: #887bffff; border-color: #7fc2ffff; opacity: 100%; border-width: 2px 2px; border-radius: 20px; }

                            .drop-field.insert-field.subject                    { justify-content: flex-start; width: 98%; height: 4px; color: #9b9b9bff; opacity: 0%; border: 2px dashed #9b9b9b54; background: #bdb8ff1a; font-size: 25px; font-weight: 800; user-select: none; margin: 30px 0px; transition: all 0.2s ease; }
                            .drop-field.insert-field.subject.show               { color: #9b9b9bff; border-color: #9b9b9b54; opacity: 50%;  border-width: 2px 0px; border-radius: 0px; height: 30px; margin: 17px 0px; }
                            .drop-field.insert-field.subject.show.hover         { color: #887bffff; border-color: #7fc2ffff; opacity: 100%; border-width: 2px 2px; border-radius: 20px; }

                            .drop-module-card-insert-content                        { position: relative; display: flex; align-items: center; width: 100%; height: 50px; overflow: clip; top:-2px; }
                            .drop-module-card-insert-content.plus                   {  }
                            .drop-module-card-insert-content.arrow                  { top: -52px; }
                            .drop-module-card-insert-content.text                   { overflow: visible; top: -102px }
                            .drop-module-card-insert-content.text.add               { justify-content: center; }
                            .drop-module-card-insert-content.text.insert            { justify-content: flex-start; }

                            .drop-module-card-insert-arrow                          { font-size: 500px; display: flex; align-items: flex-start; justify-content: center; height: 50px; position: relative; left: calc(50% - 145px); background: transparent; opacity: 0%;                          transition: all 0.5s cubic-bezier(0, 1, 0.25, 1); line-height: 5%; }
                            .drop-module-card-insert-arrow.show                     { opacity: 50%; }
                            .drop-module-card-insert-arrow.show.hover               { left: 50%; opacity: 100%; }

                            .drop-module-card-insert-plus                           { transform: translate(  0px, 14px) rotate(  0deg); font-size: 50px ;  position: relative; left: 0px; display: flex; justify-content: center; height: 50px; width: 100%; background: transparent; opacity: 0%; transition: all 0.5s cubic-bezier(0, 1, 0.25, 1); line-height: 39%; }
                            .drop-module-card-insert-plus.show                      { opacity: 50%; }
                            .drop-module-card-insert-plus.show.hover                { transform: translate(130px, 30px) rotate(180deg); font-size: 280px; opacity: 100%; line-height: 10%; }

                            .drop-module-card-insert-text                           { display: flex; justify-content: flex-start; align-items: center; position: relative; overflow-x: clip; text-wrap: nowrap; width: 0px; height: 50px; background: transparent; opacity: 50%;                   transition: all 0.5s cubic-bezier(0, 1, 0.25, 1); }

                            .drop-module-card-insert-text.add.fr                { --width: 263px; --x-translation: calc(0.5*var(--width) - 20px); }
                            .drop-module-card-insert-text.add.en                { --width: 230px; --x-translation: calc(0.5*var(--width) - 20px); }
                            .drop-module-card-insert-text.insert.fr             { --width: 150px; --x-translation:  50px; }
                            .drop-module-card-insert-text.insert.en             { --width: 150px; --x-translation:  50px; }

                            .drop-module-card-insert-text.add.fr::before            { content: "Ajouter un module ici";}
                            .drop-module-card-insert-text.add.en::before            { content: "Add a module here";}
                            .drop-module-card-insert-text.add                       { width: 0px; right: 0px; }
                            .drop-module-card-insert-text.add.hover                 { width: var(--width); right: var(--x-translation); opacity: 100%; }

                            .drop-module-card-insert-text.insert.fr::before         { content: "Insérer ici"; }
                            .drop-module-card-insert-text.insert.en::before         { content: "Insert here"; }
                            .drop-module-card-insert-text.insert                    { width: 0px; right: calc(var(--x-translation) + var(--width) - 50%); }
                            .drop-module-card-insert-text.insert.hover              { width: var(--width); right: calc(var(--width) - 50%); opacity: 100%; }

                            .drop-module-card-insert-hitbox                     { display: flex; position: relative; top: -152px; width: calc(100% - -4px); min-height: 50px; border-radius: 20px; cursor: pointer; }


                            .drop-subject-card-insert-content                   { position: relative; display: flex; align-items: center; width: 100%; height: 30px; overflow: clip; top:-2px; }
                            .drop-subject-card-insert-content.plus              {  }
                            .drop-subject-card-insert-content.arrow             { top: -32px; }
                            .drop-subject-card-insert-content.text              { overflow: visible; top: -62px }
                            .drop-subject-card-insert-content.text.add          { justify-content: center; }
                            .drop-subject-card-insert-content.text.insert       { justify-content: flex-start; }

                            .drop-subject-card-insert-arrow                     { font-size: 280px; display: flex; align-items: flex-start; justify-content: center; height: 30px; position: relative; left: calc(50% - 120px); background: transparent; opacity: 0%;                       transition: all 0.5s cubic-bezier(0, 1, 0.25, 1); line-height: 7%; }
                            .drop-subject-card-insert-arrow.show                { opacity: 50%; }
                            .drop-subject-card-insert-arrow.show.hover          { left: 50%; opacity: 100%; }

                            .drop-subject-card-insert-plus                      { transform: translate(0%, 4px) rotate(0deg)   ; font-size: 50px;  position: relative; left: 0px; display: flex; justify-content: center; height: 30px; width: 100%; background: transparent; opacity: 0%;  transition: all 0.5s cubic-bezier(0, 1, 0.25, 1); line-height: 33%; }
                            .drop-subject-card-insert-plus.show                 { opacity: 50%; }
                            .drop-subject-card-insert-plus.show.hover           { transform: translate(9%, 80%) rotate(180deg); opacity: 100%; font-size: 200px; line-height: 10%; }

                            .drop-subject-card-insert-text                      { display: flex; justify-content: flex-start; align-items: center; position: relative; overflow-x: clip; text-wrap: nowrap; width: 0px; height: 50px; background: transparent;  opacity: 50%;              transition: all 0.5s cubic-bezier(0, 1, 0.25, 1); }

                            .drop-subject-card-insert-text.add.fr           { --width: 280px; --x-translation: calc(0.5*var(--width) - 20px); }
                            .drop-subject-card-insert-text.add.en           { --width: 230px; --x-translation: calc(0.5*var(--width) - 20px); }
                            .drop-subject-card-insert-text.insert.fr        { --width: 123px; --x-translation:  50px; }
                            .drop-subject-card-insert-text.insert.en        { --width: 135px; --x-translation:  50px; }

                            .drop-subject-card-insert-text.add.fr::before       { content: "Ajouter une matière ici";}
                            .drop-subject-card-insert-text.add.en::before       { content: "Add a subject here";}
                            .drop-subject-card-insert-text.add                  { width: 0px; right: 0px; }
                            .drop-subject-card-insert-text.add.hover            { width: var(--width); right: var(--x-translation); opacity: 100%; }

                            .drop-subject-card-insert-text.insert.fr::before    { content: "Insérer ici"; }
                            .drop-subject-card-insert-text.insert.en::before    { content: "Insert here"; }
                            .drop-subject-card-insert-text.insert               { width: 0px; right: calc(var(--x-translation) + var(--width) - 50%); }
                            .drop-subject-card-insert-text.insert.hover         { width: var(--width); right: calc(var(--width) - 50%); opacity: 100%; }

                            .drop-subject-card-insert-hitbox                { display: flex; position: relative; top: -92px; width: calc(100% - -4px); min-height: 30px; border-radius: 20px; cursor: pointer; }

                        `;
                    //#endregion





                    //#region -CONTENT AREA _______________________
                        styles += `
                            .content-area { display: flex; flex-direction: column; align-items: center; gap: 24px; width: 100%; }
                        `;




                        // MARK: Intranet table
                        styles += `
                            .intranet-fold { background: #f9fafb; margin: 20px 0px; border-radius: 20px; padding: 20px 24px; border-bottom: 1px solid #e5e5e5; display: flex; justify-content: center; align-items: center; cursor: pointer; font-family: 'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif; color: #1a1a1a; }
                            .intranet-fold:hover { background: #f3f4f6; }
                            .intranet-text { display: flex; align-items: center; font-size: 18px; font-weight: 600; color: #1a1a1a; }
                            .intranet-toggle { width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; transition: transform 0.3s ease; }
                            .intranet-toggle.openLeft { transform: rotate(-180deg); }
                            .intranet-toggle.openRight { transform: rotate(180deg); }
                        `;


                        // MARK: semester section
                        styles += `
                            .semester-section   { display: flex; flex-direction: column; align-items: center; width: 100%; background: white; border-radius: 24px; overflow: hidden; border: 1px solid #e5e5e5; transition: all 0.3s ease; }
                            .semester-header        { display: flex; justify-content: space-between; align-items: center; width: 100%; background: #f9fafb; padding: 20px 24px; border-bottom: 1px solid #e5e5e5; cursor: pointer; }
                            .semester-header:hover  { background: #f3f4f6; }
                            .semester-info              { display: flex; align-items: center; gap: 12px; }
                            .semester-name              { font-size: 24px; font-weight: 600; color: #1a1a1a; }
                            .semester-averages          { display: flex; align-items: baseline; gap: 6px; padding: 6px 12px; background: white; border: 1px solid #575757; border-radius: 8px; font-size: 19px; font-weight: 600; transition: all 0.2s ease; }
                            .semester-averages.good         { color: #10b981; border-color: #10b98130; }
                            .semester-averages.bad          { color: #ef4444; border-color: #ef444430; }

                            .semester-toggle                { display: flex; justify-content: center; align-items: center; width: 24px; height: 24px; font-size: 18px; transition: transform 0.3s ease; }
                            .semester-toggle.open           { transform: rotate(180deg); }

                            .semester-content               { padding: 50px 24px; display: none; }
                            .semester-content.show          { display: flex; flex-direction: row; width: 100%; gap: 0px; transition: all 0.2s ease; }
                            .semester-content.show.edit     { padding: 24px; }
                            .semester-content.show.dragging { width: 73%; gap: 20px; }

                            .semester-body      { display: flex; flex-direction: column; width: 100%; gap: 20px; transition: gap 0.2s ease; }
                        `;





                        // MARK: -MODULES SECTION
                        styles += `

                            .modules-section                                { display: flex; flex-direction: column; gap: 50px; align-items: center; width: 100%; transition: all 0.3s ease; }
                            .modules-section.edit                           { gap: 12.5px; }
                        `;






                        // MARK: -MODULE CARDS
                        styles += `

                            .module-card                { display: flex; flex-direction: column; align-items: center; width: 100%; position: relative; background: #fafafa; border-radius: 25px; outline: 3px solid #e5e5e5; scroll-margin: 70px; overflow: clip; transition: all 0.2s ease; }
                            .module-card.validated      { outline-color: #10b981ff; background: radial-gradient(transparent 0%, #f0fdf4ff 75%); }
                            .module-card.failed         { outline-color: #ef4444ff; background: radial-gradient(transparent 0%, #fef2f2ff 75%); }
                            .module-card.unknown        { outline-color: #6d6d6dff; background: radial-gradient(transparent 0%, #d1d1d1ff 75%); }

                            .module-card-header                  { display: flex; justify-content: space-between; align-items: center; padding: 20px 20px 18px 20px; border-bottom: 3px solid #e5e5e5; border-radius: 22px 22px 0px 0px; width: 100%; min-height: 80px; max-height: 80px; cursor: pointer; z-index: 2; transition: all 0.1s ease; }
                            .module-card-header.fold             { border-radius: 25px; }
                            .module-card-header.validated        { border-color: #10b981ff; background: linear-gradient(300deg, #e0ffeaff 30%, transparent); }
                            .module-card-header.failed           { border-color: #ef4444ff; background: linear-gradient(300deg, #ffd9d9ff 30%, transparent); }
                            .module-card-header.unknown          { border-color: #6d6d6dff; background: linear-gradient(300deg, #acacacff 30%, transparent); }
                            .module-card-header:hover            { filter: brightness(calc(0.01 * 105)); opacity: 90%; }
                            .module-delete-btn                  { border-radius: 14px; background: transparent; margin: 0; text-transform: none; -webkit-appearance: button; font: 1em Arial,Helvetica,Verdana,sans-serif; width: auto; padding: 5px; overflow: visible; cursor: pointer; color: #34404F; text-shadow: none; font-weight: normal; border: 3px solid; border-color: white; transition: all 0.2s ease; }

                            .module-card-header-left-side        { display: flex; align-items: center; justify-content: flex-start; width: 35%; }
                            .module-title                    { font-size: 20px; font-weight: 800; color: #1a1a1a; width:42%; margin-bottom: 2px; }
                            .module-title.input              { font-size: 20px; font-weight: 800; color: #1a1a1a; width:90%; border-radius: 12px; padding-left: 10px; }


                            .module-subject-total-coef-div   { display: flex; flex-direction: column; text-align: left; width:47%; gap:4px; padding: 0px 10px; font-size: 14px; opacity: 100%; transition: all 0.1s ease; }
                            .module-subject-total-coef-value { display: flex; text-align: left; font-size: 13px; font-weight: 600; gap: 8px; }
                            .module-subject-total-coef-debug { display: flex; text-align: left; font-size: 13px; }


                            .module-card-content            { display: flex; flex-direction: column; width: 100%; align-items: center; gap: 0px; padding: 8px 0px 18px 0px; opacity: 100%; transition: all 0.2s ease; }
                            .module-card-content.edit-mode  { gap: 5px; }

                            .module-info                        { display: flex; flex-direction: row; justify-content: space-around; align-items: center; position: relative; top: -10px; width:97%; min-height: 36px; background: #eef2ff00; border:1px solid #c7d2fe00; padding: 0px 8px 3px 8px; border-radius: 0px 0px 8px 8px; margin-top: -1px; opacity: 100%; transition: all 0.2s ease; }
                            .module-info-bar                    { display: flex; flex-direction: row; justify-content: space-between; align-items: center; width:48%; background: #eef2ff; border:1px solid #c7d2fe; padding: 3px 15px; border-radius: 0px 0px 8px 8px; }
                            .module-info-clear                  { display: flex; flex-direction: row; justify-content: center; align-items: center; font-size: 12px; background: #d7e0ff; border: 2px solid; border-radius: 10px; padding: 2px 7px; user-select: none; width: 220px; margin-right: 8px; cursor: pointer; transition: all 0.2s ease; }
                            .module-info-clear:hover            { width: 240px; font-size: 11.5px; margin-right: 0px; background: #eef2ff; }
                            .module-info-clear.disabled         {  }
                            .module-info-clear.sim              {  }

                            .module-card-header-right-side  { display: flex; justify-content: flex-end; align-items: center; width: 20%; gap: 6px; font-size: 19px; font-weight: 600; text-wrap-mode: nowrap; }
                            .module-class-average               { display: flex; justify-content: flex-end; align-items: center; width: 80px; font-size: 17px; }
                            .module-average                     { display: flex; justify-content: flex-end; align-items: center; font-size: 26px; font-weight: 800; }
                            .module-average.good                { color: #10b981; }
                            .module-average.bad                 { color: #ef4444; }
                            .module-average.unknown             { color: #6d6d6dff; }
                            .module-toggle                      { display: flex; justify-content: center; align-items: center; width: 24px; height: 24px; line-height: 1px; margin-left: 5px; font-size: 18px; color: #000000; transition: transform 0.3s ease; }
                            .module-toggle.open                 { transform: rotate(180deg); }


                            .module-details                     { display: flex; flex-direction: column; align-items: center; width: 97%; gap: 30px; opacity: 100%; transition: all 0.2s ease; }
                            .module-details.edit-mode           { gap: 0px; }

                        `;




                        // MARK: -UNCLASSIFIED SECTION
                        styles += `

                            .unclassified-section   { display: flex; flex-direction: column; align-items: center; width: 100%; background: #fff8f0; border-radius: 20px; padding: 20px; border: 2px dashed #fbbf24; transition: height 0.2s ease; }
                            .unclassified-content   { display: flex; flex-direction: column; align-items: center; gap: 25px; width: 99%; height: 100%; }
                            .unclassified-title     { display: flex; align-items: center; gap: 8px; width: 97%; font-size: 16px; font-weight: 600; color: #92400e; margin-bottom: 16px; }
                        `;




                        //#region -SUBJECT CARDS .....................................
                            styles += `

                                .subject-card               { display: flex; flex-direction: column; justify-content: space-between; align-items: center; width: 100%; height: 100%; min-height: 70px; position: relative; border-radius: 20px; outline: 4px solid #ffffffff; opacity: 100%; overflow: clip; transition: outline-color 0.3s ease, transform 0.3s ease, all 0.2s ease; }
                                .subject-card.detailed      { }
                                .subject-card.compact       { }
                                .subject-card.scroll-to     { transform: scale(102%); outline-color: #5f77ff; border-color: #5f77ff; }

                                .subject-card.good                  { box-shadow: 0px 0px 0px 0px  #39ff8f; background: linear-gradient(300deg, #f0fdf4 30%, transparent); }
                                .subject-card.good:hover            { box-shadow: 0px 0px 13px 5px #39ff8f; }
                                .subject-card.meh                   { box-shadow: 0px 0px 0px 0px  #fff27b; background: linear-gradient(300deg, #fff2e4 30%, transparent); }
                                .subject-card.meh:hover             { box-shadow: 0px 0px 13px 5px #fff27b; }
                                .subject-card.bad                   { box-shadow: 0px 0px 0px 0px  #ff7b7b; background: linear-gradient(300deg, #fef2f2 30%, transparent); }
                                .subject-card.bad:hover             { box-shadow: 0px 0px 13px 5px #ff7b7b; }
                                .subject-card.unknown               { box-shadow: 0px 0px 0px 0px  #6d6d6d; background: linear-gradient(300deg, #c5c5c5 30%, transparent); }
                                .subject-card.unknown:hover         { box-shadow: 0px 0px 13px 5px #6d6d6d; }

                                .subject-card-header        { display: flex; flex-direction: row; justify-content: space-between; align-items: center; width: 100%; min-height: 70px; border-radius: 20px 20px 0px 0px; outline: 4px solid white; padding: 5px 11px; font-weight:700; font-size: 15px; vertical-align: top; cursor: pointer; z-index: 1; transition: all 0.2s ease; }
                                .subject-card-header.compact    { border-radius: 20px; }
                                .subject-card-header.good       { background: linear-gradient(300deg, #e3ffeb 30%, transparent); }
                                .subject-card-header.meh        { background: linear-gradient(300deg, #ffe8d0 30%, transparent); }
                                .subject-card-header.bad        { background: linear-gradient(300deg, #ffe0e0 30%, transparent); }
                                .subject-card-header.unknown    { background: linear-gradient(300deg, #b8b8b8 30%, transparent); }

                                .subject-card-header-left-side          { display: flex; justify-content: flex-start; align-items: center; gap: 8px; width: 50%; height: 100%; text-wrap-mode: nowrap; }
                                .subject-card-header-left-side-text     { display: flex; flex-direction: column; justify-content: center; align-items: flex-start; gap: 8px; padding-left: 20px; width: 95%; height: 100%; text-wrap-mode: nowrap; }
                                .subject-card-header-left-side-text.edit    { padding-left: 0; }
                                .subject-card-header-grades-details         { opacity: 0%; transition: all 0.2s ease; }
                                .subject-card-header-grades-details.show    { opacity: 100%; }
                                .subject-name                   { font-weight: 800; color: #1a1a1a; font-size: 16px }
                                .subject-name.input             { font-weight: 800; color: #1a1a1a; font-size: 16px; border: 2px solid #797979; border-radius: 15px; padding-left: 8px; width: calc(100% + 10px); height: 25px;}
                                .subject-coef-input-box         { padding-left: 5px; width: 48px; border-radius: 8px; }

                                .subject-total-coef-div        { display: flex; flex-direction: column; gap: 4px; text-align: left; width: 0; font-size: 13px; text-wrap-mode: nowrap; opacity: 100%; transition: all 0.1s ease; }
                                .subject-total-coef-value      { display: flex; gap: 15px; text-align: left; font-weight: 600; gap: 8px; }
                                .subject-total-coef-debug      { display: flex; gap: 15px; text-align: left; font-weight: 400; }
                                .subject-insert-field                           { display: flex: flex-direction: column; align-items: center; height: 0px; width: 100%; margin: 0px 0px; transition: height 0.2s ease, margin 0.2s ease; }
                                .subject-insert-field.show                      { height: 50px; margin: 10px 0px; }

                                .subject-card-header-right-side    { display: flex; justify-content: flex-end; align-items: center; width: 0; height: 100%; gap: 4px; font-size: 17px; text-wrap-mode: nowrap; }
                                .subj-average           { display: flex; justify-content: flex-end; padding-right: 20px; font-size: 24px; font-weight: 800; text-wrap-mode: nowrap; transition: all 0.2s ease; }
                                .subj-average.good      { color: #10b981; }
                                .subj-average.bad       { color: #ef4444; }
                                .subject-delete-btn     { border-radius: 14px; background: transparent; margin: 0; text-transform: none; -webkit-appearance: button; font: 1em Arial,Helvetica,Verdana,sans-serif; width: auto; padding: 5px; overflow: visible; cursor: pointer; color: #34404F; text-shadow: none; font-weight: normal; border: 3px solid; border-color: white; transition: all 0.2s ease; }


                                .selected-card-notif-container              { display: grid; justify-items: end; gap: 10px; position: fixed; top: 50px; right: 10px; z-index: 301; transition: width 0.3s ease; }
                                .selected-card-notif-div                    { display: flex; flex-direction: row; align-items: center; justify-content: flex-start; position: relative; left: 500px; height: 60px; width: max-content; background: #9696ff; border-radius: 18px; border: 5px solid #d4daff; font-size: 13px; font-weight: 500; color: black; padding: 10px; gap: 5px; transition: left 0.3s ease, box-shadow 0.3s ease; }
                                .selected-card-notif-div.on                 { left: 0px; box-shadow: 4px 5px 11px 0px #00000061; }
                                .selected-card-notif-div-scroll-btn         { font-size: 20px; line-height: 21px; height: 20px; user-select: none; cursor: alias; transition: color 0.2s ease; }
                                .selected-card-notif-div-scroll-btn:hover   { color: white; }
                                .selected-card-notif-div-del-btn            { color: #640000; font-size: 20px; line-height: 17px; height: 20px; cursor: pointer; user-select: none; transition: color 0.2s ease; }
                                .selected-card-notif-div-del-btn:hover      { color: #ffffff; }
                            `;




                            // MARK: grades table
                            styles += `

                                .grades-table                        { background: linear-gradient(300deg, #c5c5c5 30%, transparent); width: 98%; margin-top: 4px; transition: all 0.2s ease; }
                                .grades-table.good                   { background: linear-gradient(300deg, #f0fdf4 30%, transparent); }
                                .grades-table.meh                    { background: linear-gradient(300deg, #fff2e4 30%, transparent); }
                                .grades-table.bad                    { background: linear-gradient(300deg, #fef2f2 30%, transparent); }

                                .grade-row                           { border-bottom: 1px solid white /* #e4e4e4 */; height: 40px; transition: background 0.3s ease; }
                                .grade-row.last                      { border-bottom: none; }
                                .grade-row.sim                       { background: #e9efff9a; }
                                .grade-row:hover                     { background: #eeedfd; }


                                .grades-table th                     { padding: 10px 12px; height: 39px; font-size: 12px; font-weight: 600; color: #666; text-transform: uppercase; letter-spacing: 0.5px; border: 3px solid white; border-right-width: 2px; border-left-width: 2px; border-top-width: 0px; text-align: center; text-wrap-mode: nowrap; }
                                .grades-table td                     { padding: 10px; font-size: 14px; max-height: 45px; min-height: 40px; text-wrap-mode: nowrap; }

                                .grades-table-header-type               { width: 30%; }
                                .grades-table-header-type.dragging      { width: 30%; }
                                .grades-table-type                   { padding-left:30px; transition: all 0.2s ease; }

                                .grades-table-header-grade              { width: 13%; }
                                .grades-table-header-grade.dragging     { width: 15%; }
                                .grades-table-grade                  { text-align: right; transition: all 0.2s ease; }

                                .grades-table-header-coef               { width: 10%; }
                                .grades-table-header-coef.dragging      { width: 15%; }
                                .grades-table-coef                   { text-align: right; transition: all 0.2s ease; }

                                .grades-table-header-classAvg           { width: 10%; }
                                .grades-table-header-classAvg.dragging  { width: 15%; }
                                .grades-table-classAvg               { text-align: right; transition: all 0.2s ease; }

                                .grades-table-header-date               { width: 10%; }
                                .grades-table-header-date.dragging      {  }
                                .grades-table-date                   { text-align: right; transition: all 0.2s ease; }

                                .grades-table-header-teacher            { width: 32%; }
                                .grades-table-header-teacher.dragging   { color: transparent; border-right-width: 0px; }
                                .grades-table-teacher                { text-align: end;   transition: all 0.2s ease; display: table-cell; font-size:12px;color: #999; }

                                .grades-table-header-add-sim-cell       { width: 0%; }
                                .grades-table-add-sim-cell           { transition: all 0.2s ease; }


                                .grade-row-unsorted-grades           { background: unset; border-bottom: 1px solid white; transition: background 0.3s ease; height: 39px; }
                                .grade-row-unsorted-grades:hover     { background: #c9d8e7ff; }
                                .grade-row-unsorted-grades.last      { border-bottom: none; height: 41px; }

                                .grade-type      { font-size: 12px; color: #666; margin-top: 2px; }
                                .grade-value     { font-weight: 600; font-size: 16px; }
                                .grade-good      { color: #10b981; }
                                .grade-medium    { color: #f59e0b; }
                                .grade-bad       { color: #ef4444; }
                                .grade-date      { font-size: 12px; color: #999; }

                                .subject-sim-del-btn        { border: 1px solid #A7CEDF; border-radius: 6px; cursor: pointer; }
                                .sim-add-btn                { display: flex; align-items: center; justify-content: center; height: 25px; width: 67px; max-width: 140px; margin-bottom: 0; padding: 6px 10px; border: 1px solid; border-radius: 15px; user-select: none; }
                                .simulated-grade-input         { border-radius: 10px; border: 1px outset #667eea; padding: 2px 10px}
                                .simulated-grade-input.sim-inp-type    { width: 55%;  max-width:250px; height:25px }
                                .simulated-grade-input.sim-inp-grade    { width: 100%; max-width:75px;  height:25px }
                                .simulated-grade-input.sim-inp-coef    { width: 100%; max-width:60px;  height:25px }
                                .simulated-grade-input.sim-inp-date    { width: 100%; max-width:140px; height:25px }
                                .simulated-grade-input-edit    { border-radius: 10px; border-color: #667eea; padding: 2px 10px; color: inherit; }
                                .grade-sim-del-btn           { border: none; border-radius: 6px; cursor: pointer; }
                                .grade-checkbox  { cursor: pointer; }
                            `;



                            // MARK: icons
                            styles += `

                                .fold-icon  { cursor: pointer; user-select: none; }

                                .drag-icon                  { display: flex; justify-content: center; align-items: center; border: 2px solid; color: black; border-radius: 8px; line-height: 0px; cursor: pointer; user-select: none; transition: all 0.2s ease; }
                                .drag-icon:hover            { color: #a1a1a1; }
                                .drag-icon.subject              { width: 25px; height: 25px; font-size: 17px; }
                                .drag-icon.module               { width: 30px; height: 30px; font-size: 26px; font-weight: 600; }

                                .tick-icon          { height: 30px; width: 30px; font-size: 35px; line-height: 28px; color: #004cff; cursor:pointer; user-select:none; transition: all 0.2s ease; }
                                .tick-icon.subject  { height: 27px; width: 27px; }
                                .tick-icon.module   {  }
                                .tick-icon:hover    { color: #89adff; }
                            `;


                            // MARK: .................................................................
                        //#endregion






                        // MARK: _________________________________________
                    //#endregion








                    //#region -_____ HIGHEST INSTANCE STYLES _____





                        // MARK: Animations
                        styles += `

                            /* @media (max-width: 768px)   {
                                #dash-header { flex-direction:column; align-items:start; gap:16px; }
                                .average-display { flex-direction:column; gap:4px; } .average-number { font-size:36px; }
                            } */

                            .loading            { text-align: center; padding: 40px; color: #999; }
                            @keyframes dots     { 0%,20%{content:'.';} 40%{content:'..';} 60%,100%{content:'...';} }
                            .loading::after     { content: '...'; animation: dots 1.5s steps(4, end) infinite; }

                            @keyframes fadeIn   { from { opacity: 0%; transform: translateY(10px); } to { opacity: 100%; transform: translateY(0); } }
                            .fade-in            { animation: fadeIn 0.3s ease; }

                            @keyframes scrollTo { 15% {transform: scale(100%);} 100% {transform: scale(102%); outline-color: #5f77ff; border-color: #5f77ff} }

                            @keyframes slightHorizShake { 0% {left: 0px} 25% {left: 3px} 50% {left: -3px} 75% {left: 3px} 100% {left: 0px} }
                            .slight-horiz-shake { animation: var(--slight-horiz-shake-duration, 0.3s) slightHorizShake ease; }

                            @keyframes infiniteAlternateScaleUp     { from {transform: scale(100%)} to {transform: scale(var(--infinite-alternate-scale-up-scale, 110%))} }
                            .infinite-alternate-scale-up    { animation: infiniteAlternateScaleUp var(--infinite-alternate-scale-up-duration, 1s) alternate infinite ease-in-out; }

                            @keyframes hoveringElem  { from { transform: translateY(0px); } to { transform: translateY(var(--hoveringElem-amp, 20px)); } }
                        `;


                        // MARK: Modal
                        styles += `

                            .modal  { --bg-end-color: white; --bg-start-color: #ffffff61; --bg-start-gradient: 20%; --scrollbar-thumb-color: #888; --scrollbar-thumb-color-hover: #555; max-width: min(var(--modal-max-width, 100%), 100%); max-height: min(var(--modal-max-height, 100%), 100%); transform: translateZ(0) scale(110%); border-radius: 20px; border: 0px solid #ffffff; background: radial-gradient(closest-corner, var(--bg-start-color) var(--bg-start-gradient), var(--bg-end-color)); opacity: 0%; transition: all 0.3s ease; }
                            .modal.blur { backdrop-filter: blur(calc(250px / 100)); }
                            .modal.show { border-width: 8px; transform: translateZ(0) scale(100%); opacity: 100%; }

                            .modal-close-btn-container { width: var(--modal-close-btn-container-size); height: var(--modal-close-btn-container-size); font-size: 20px; user-select: none; cursor: pointer; transition: all 0.2s ease; }
                            .modal-close-btn-container:hover { transform: scale(var(--modal-close-btn-container-transform-scale-hover)) }
                            .modal-close-btn           { display: flex; justify-content: center; align-items: center; transition: all 0.2s ease; }
                            .modal-close-btn.hover      { font-size: 30px; }
                            .modal-close-btn-cross          { stroke: var(--cross-color);        stroke-width: var(--cross-thickness);        stroke-linecap: var(--cross-stroke-linecap); d: path(var(--cross-path)); fill: none; }
                            .modal-close-btn-cross.hover    { stroke: var(--cross-color-hover);  stroke-width: var(--cross-thickness-hover);  stroke-linecap: var(--cross-stroke-linecap-hover); d: path(var(--cross-path-hover)); }
                            .modal-close-btn-circle         { stroke: var(--border-color);       stroke-width: var(--border-thickness);       r: calc(var(--border-radius) - var(--border-thickness)); fill: none; }
                            .modal-close-btn-circle.hover   { stroke: var(--border-color-hover); stroke-width: var(--border-thickness-hover); r: calc(var(--border-radius-hover) - var(--border-thickness-hover)); }

                        `;


                        // MARK: Fonts
                        styles += `
                            .jura {
                                font-family: "Jura", sans-serif;
                                font-optical-sizing: auto;
                                font-weight: 500;
                                font-style: normal;
                            }

                        `;


                        // MARK: Scroll bar
                        styles += `
                            /* width */
                            ::-webkit-scrollbar {
                                width: var(--scrollbar-width, 10px);
                            }

                            /* Track */
                            ::-webkit-scrollbar-track {
                                background: var(--scrollbar-track-color, #ddcdff);
                                border-radius: 170px;
                            }

                            /* Handle */
                            ::-webkit-scrollbar-thumb {
                                background: var(--scrollbar-thumb-color, #616bff);
                                border-radius: 100px;
                            }

                            /* Handle on hover */
                            ::-webkit-scrollbar-thumb:hover {
                                background: var(--scrollbar-thumb-color-hover, #9fa6ff);
                            }
                        `;

                    //#endregion



                //#endregion


                const styleSheet = document.createElement("style");
                styleSheet.textContent = styles;
                document.head.appendChild(styleSheet);

            }



            // MARK: render()
            /**
             * Creates the {@link HTMLElement} associated with ***this*** {@link ECAMDashboard}.
             * If it already exists, updates its content.
             * 
             * @param {boolean} [fadeIn=false] 
             */
            render(fadeIn=false) {

                document.querySelector(".site-breadcrumbs")?.remove();
                document.querySelector(".portlet-topper")?.remove();


                this.html.className = "ecam-dash";
                this.html.id = "ecamDash3_0";
                this.html.dataset.offlineMode = ""+this.offline;

                this.gradesTable?.parentElement?.insertBefore(this.html, this.gradesTable)
                if (this.offline) {
                    this.html.style.width = "94%";
                    this.html.style.margin = "40px 3% 30px";
                }

                const notifContainer = document.createElement("div");
                notifContainer.className = "selected-card-notif-container";

                const intranetFold = document.querySelector(".intranet-fold");
                if (intranetFold) {
                    intranetFold.parentNode?.insertBefore(this.html, intranetFold);
                }
                else {
                    Object.values(document.body.children).forEach(child => {child.remove()});
                    document.body.appendChild(this.html);
                }
                this.html.insertBefore(notifContainer, this.html.querySelector("#dash-header"));


                const moduleStats = this.getModuleStats();
                const innerHTML = `
                ${this.offline ? `
                <div class="offline-mode-title">OFFLINE</div>
                <div class="offline-mode-subtitle jura"></div>
                ` : ""}

                <div id="emptyDivToRemoveTheDragImage"></div>
                <div class="currently-loading">
                    <div class="loading-symbol" style="--offset-offset: calc(0 * 100% / 6)"></div>
                    <div class="loading-symbol" style="--offset-offset: calc(1 * 100% / 6)"></div>
                    <div class="loading-symbol" style="--offset-offset: calc(2 * 100% / 6)"></div>
                    <div class="loading-symbol" style="--offset-offset: calc(3 * 100% / 6)"></div>
                    <div class="loading-symbol" style="--offset-offset: calc(4 * 100% / 6)"></div>
                    <div class="loading-symbol" style="--offset-offset: calc(5 * 100% / 6)"></div>
                </div>`
                +
                `<div class="over-header-btns jura">

                    <div class="over-header-report-btns">
                        <div     class="over-header-btn issue mail-info  ${this.lang}">
                            <div class="over-header-btn-mail-info-text"></div>
                            <div class="over-header-btn-copied-cue"></div>
                        </div>
                        <a      class="over-header-btn issue share-config ${this.lang}" href="${this.repoLinks.configShare    }" target="_blank" tabindex="-1"></a>
                        <a      class="over-header-btn issue suggest-idea ${this.lang}" href="${this.repoLinks.suggestionIssue}" target="_blank" tabindex="-1"></a>
                        <a      class="over-header-btn issue report-issue ${this.lang}" href="${this.repoLinks.reportIssue    }" target="_blank" tabindex="-1"></a>
                        <button class="over-header-btn issue issue-btn" id="reportIssueBtn" tabindex="0">🚩</button>
                    </div>

                    <div class="over-header-help-btns">
                        <div class="over-header-btn how-to-use-btn">?</div>
                        <div class="over-header-how-to-use-btns" style="display: none">
                            <a   class="over-header-btn help doc-btn fr"  href="${this.repoLinks.readMeHowToUse}" target="_blank" >${this.createExternalLinkSymbol({margin: [0,0,0,4]})}</a>
                            <div class="over-header-btn help keybinds-btn fr"></div>
                            ${`<div class="over-header-btn help tuto-btn fr"></div>` + ""}
                            <div class="over-header-btn help first-steps-btn fr"></div>
                        </div>
                    </div>

                    <div class="over-header-btn settings-btn">⚙️</div>

                </div>`
                +
                `<div id="dash-header">
                    <div style="display: flex;flex-direction: row;" id="aui_3_2_0_1305">
                        <img draggable="false" src="https://upload.wikimedia.org/wikipedia/commons/5/51/ECAM-LaSalle-bleu-seul.png" alt="ECAM Logo" style="margin: 0px 0px 0px -10px;height: 141px;width: 148px; user-select: none;" id="aui_3_2_0_1304">
                        <div style="margin: 30px 0px 0px 0px;">
                            <div class="dash-title">
                                <div class="dash-title-text"></div>
                                <a class="patch-notes-link" id="patchNotesLink" href="${this.repoLinks.patchNotes}" target="_blank"><div>${this.scriptVersion}</div><div>${this.createExternalLinkSymbol()}</div></a>
                            </div>
                            <div class="dash-subtitle jura"></div>
                            <div style="display: flex; gap: 2px; user-select: none;">
                                <div class="lang-btn ${new LanguageSensitiveObject({en: "active", fr: "inactive"}).content}" id="en-lang-btn">
                                    <img style="display: flex; margin: 6px 0px 0px 6px; width:20px; height:20px" alt="🇬🇧" src="${`
                                        data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAMAAABiM0N1AAAABGdBTUEAALGPC/xhBQAAAAFzUkdCAK7OHOkAAAECUExURUdwTL6/w7pOXQcmd3aItpsCC7IaMURBdgAKW8rJy7QIJtPS0gIUZgASY7h7hZ4BDgADTwMofAASYxEka8/KywATZby0uQgda6gFGbpoc6QTIgAHVgAdcrC0v56jsszMzKkCFk1djU1Yg32Prv///8sBGNMHJs8CHdQLLAAegwATeNEDIAAujwAKZtYRMgANa9YgPAAoiP79/cQAEeZ9i+vt89Xc6wEKXPn3+N9vfhg/lOmKlwImfPPKzwIZb83U5fvu8AADTdtGXN9YaoydwxcwgfK8w11zrPfV2UNfovnh5Nk0TOycp7jD2t3d3TFLk6iz0fCttqsBEr0OLcy5vMWboL7jb4MAAAAkdFJOUwD+/X39/3kQfoH+/ShvJ4HW15JNuady6j+76b+/7/FQt331fQrzi9EAAAaxSURBVFjD7Zhpe6JYE4bd2mVMJz0TJ1t30t3zIiIkigjIIkoDsrihifn/f+WtOueAmjhz9XybD/1ovEyE26eqTp0lhcIv/dJ/VzXQWY3oX913fr5HnF1+/OPPL78zffnzj/LHy7Pzn+HVbi5uGwz4tdWqWOPxYHys3+9btxfVm5t/4NXOq9/uSjsE1b62muv1urmJrMHgkTxRCJoVm+ZvoLtvt42ry7Ozo4ghCWeXjVbp+bm0azYK51etNUozFGMaWY+HGlhTzXx5QZTZvJ9dX3+BiOvlj6ByHfJwfV3ZIcdZA6haMl8doHCKwnHGJjnAAEhXVKEnCC8v5ro4m+Tq9+HZf5oFu9Jw6MUcAb28yJ4auhyVHlgZBkRBIMFWpla32x2L4h6XrhxPkoCjrB++E5AsL/zlXCEkZZWZgjxlIEGwOd3qDsgjU6SHC8LhuOKsDqEtZLkHLC9DaRVr8EgfWWgZCCmM9BhoW1mSfOAoWjqqFxrN3Vb1ZIQBipAMMEUrR0CCkDnaY7rpyrV7Eu/jHVr0BKD/BStNmW/NBUQg+6FBMxU9Dvah5Y5yzCDSY5+XBNUlHBFB5bGVVFaa4agEZcY0vMA6cCTsHRFZgYbp6dmMw0BQHysJdCMmqMXSpTlPGYhHDn8IiqauDemRlwrj7EFY6YpuOKa8N6VHp0Fgx4GwJM/hMs4RiKDcrYemtgat3mMG4nPQAC5CO4I5p98m7kHjfCyngTa35Z4gq+QqI0gIiOdzULIyQrQjL8l3TRPCEUdHjrBfyYUwFnwH41emGoB4PnOEX6SCHZ5+zK1SkYEm5b0jK4mCYDM1ONdxnNCh44BDkEAdJRDVEoolyaRa0JgW41jRQ4OCoGorHTuXKX9DQCDJ5jTdDX1hb0cLBgjpzqKN3mwiaJAEU+3g3iPtQZxrL4DDhgekuSsO0qSy0Q1OaRavCuVko9HGmMfh1lZVE6Sq9nLrxHNXUVQpAxlzJ9wu6djgtE0F8qDTBLivpSr02lqBa0Lb92AQYT/wPB3MPXnh+aqXOzo2nf/iOrb3/OGi0FivsdOg6LSpiDC/pOoS+YGHH8auYbyJX3HBgNdrDwloZ6IVMnvlKJ5xmKBSPPozMeIQiho7GKUNd/Lt9rDdRhBMbD3G6b2xk7nBJ1Gn05F4AScvCKDTJgwUcVT97YXZEU7akY4FrDZT/uYtKDOUYagb9rrnEB1S2sMD0GF6hKPcvLHDIJ09Bkk56DDLp5Jz6KZ95Idw2h9yUGaGZhIH1InkUDfv/WBoVQIiww+qy4oLtcXiqr4Hw+sYw0hHfoZtufTaQBDY8O0Q+uHNcDNc6BqvwzBYp3dBIQWWxGaRgHw7dt/3fda01IxnYgtJxyQB1ujtnDVttfRKKYY2XW2CDZuHYggyxmsYSEV/dDibPggaG9p6Tm/VHv4qs6bVVkGUWoNuotNG3C6gKRYwgSlqm8SlUrPKu9kG9jBBOvqBK+1a20TpgM7sZEZRYlOAZlhsXZjrTJoZ9eRkpemrSjLrP/1AULFCKV3RCkhc7lKG9Mr2XMPJH0GQlwxkwCwcQ0qN6WYTRMls0n8CIej7bMJW4nRFzDs+2JHVWNuk4myKoDZxpOnk4xAXLN8xNmkfGYRDQOXJhC58ND1gp9Ph8cKkK2Yg4miabNgXQdVh/tej8VOmQ1BE0gNbA7CzdKcwI4sMRCoOoNk4INe4tgDDxwth0zJ+BxoQjgJbA7QDWwi6zlBQm4H6YjQleQo9MCWYobaqzPIclfsIIuUyMCwwPU264mlQn+UREgCDmjcdQw/SydMIQXUEEY6rCh3JC7VgJoqnQZBeGp5CM4WuXLBFxhGCSFxzk+/w5lyPuuLfg2A7S8PDMTvEVoNtnqE9RN8RRDm+1IGdU74MH4GGWWjgqT+jbaTArgRRQ+ja191Vof6UICf2pM5iq1UO7Ij9U47QFGsAJVYpavjhrlqop0X4I9kwO2y3k3MYCKevQ1Afck57W4ltEiDOkN/voWmdBUwUzirts3Exwhe4IQ/tEISfjSt6ttBuTfkZQdC0XAzY0q4yGb3V5H5deibm9yDaFqOUbRkUY717Ld2Rtd8hB5zK9afPcGSp45GlDkeWz58/ja4fiqUPoOdnU1uNn6gbanvUh02Zoa2bRVDrqoYbduS06Cmq8OYUddW4/XaHqFLxAYbdkd0fo78ekHLf+Ir3NXalu29VONnV/vZkd3NTvbhtPVz/eCdANb6yU+jV7cXNT503zy8vP2LEn5ggD3BWrZ061v7s6blGjpK1X/9K+KX/sP4PsW55UIo2Nb0AAAAASUVORK5CYII=
                                    `}">
                                </div>
                                <div class="lang-btn ${new LanguageSensitiveObject({en: "inactive", fr: "active"}).content}" id="fr-lang-btn">
                                    <img style="display: flex; margin: 6px 0px 0px 6px; width:20px; height:20px" alt="🇫🇷" src="${`
                                        data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAMAAABiM0N1AAAABGdBTUEAALGPC/xhBQAAAAFzUkdCAK7OHOkAAACTUExURUdwTAAkjM7Pzs7OzrMGE74QIMPEx4hTeAAkjQARewAagbIFEgAfhc3NzdDQ0M7PzrYMG8zMzbcMG8EXKcUbLQAMd7UKGLUKGMMWJ7OhrcMVJv///+oPIO4bLgAmoOwWKAAZmQArpO8iNgAfnQATlAIyqLUGFAEoksUSIwAYhgANePnCyMbO6djY2NUWJ+7u7sCep4f8c74AAAAbdFJOUwDL+z19ffsVe3qU1jy51pA+bLyNc+Vrnu+m2KjIWToAAALxSURBVFjD7djJcuIwEIDhAAMOxuwTCAnyKgxOxg7v/3SjtraWDJKTUw60K1Vc+OqX5APK09NjHvOLJxDz3a+t9Mcoeg7DgZrDcrkejUZBL2X7NuYfo4gRZ2MmNZvhYjEHz1EYrHab18tl3LaEEonFnOPT5KtWM1zMhReY27DabUG5ABQ8cyXLTnIy9pz+vcN8seFWPRxC32G7Hf+FGW/3m7fXVmkagJ5NpGXYCOjd5Or6ejGmaRpCctJw6HTqOgaEvM8GT07ynP0RXhTbSqcIzWduDWOIgHBRJqmeELkJtQB34v4QUUs7o8MSC4t7FYECkF2UKYW9Sb2KRI8FqVWB06OI4KJSQRnuyXoUiW0mHUj2iPFAJEdOoiGVE/OV+SCxqLxTpI+LT+GGcE8Cj4AypAiqcEDyrPTSFHSS25zxnMIH6W2GnsQsitVGM8sBEf36AAOOASkDHg+EcuyiWLw+TAHGCdk5EqrOKqhQjgfCJ8ahPxxCx1W0K0tdUG4qCJKrAoMXpd4i7BwFpM+rkJNmbijh7w+xIHRanPFAiXx/khuQ7mFM6i9CzFFAlQiSDHPcRQneoCM8uqhA29NOfB/Sr48MUkWF3uY0bVfmgqyF6aIKHVcqgpxFMETlGHtkrMoDdXKYVMqlqRxhUReUmBuNiro9KXVCcllcOaoiq4emlPaAOJMoaCogHdNSXgg7GEqRRL1FR709FqRzKO0PdYt0D6X+IrWqTlGnh9LzPYgk1rIQlKogqqj70NHYZgR9VN0eJ2Ttj1GkT6udygN1BhVR/vQp6m6RUYRzfl5k1lSeItfSOFBVH3KqCfw8vwPZTRddhAgx1+GE3T6GdW2CN4oYU5Y7gITy8jIIwymfMDzM54tJOy1XC86E2G0GlHKzCxjUIoNwGtmXqGA0Wi+X0uPgVd1DhFGWs/0KvjgFhSGOyyl4su9aGjPbcAWglzDqdd9k99L1ennYzMRs9tvdaqW/GkXfvAbL+/NT8PhXwmN+7/wHgdqiCaxyTNQAAAAASUVORK5CYII=
                                    `}">
                                </div>
                            </div>
                        </div>
                    </div>`
                +
                `	<div class="header-actions jura" style="display:flex; align-items:center; user-select: none;">

                        <button class="btn btn-edit-mode ${this.editMode ? "on" : "off"}" id="editModeBtn"></button>
                        <div class="config-btns-container">
                            <div class="btn btn-export" id="exportBtn"></div>
                            <div class="btn btn-import" id="importBtn"></div>
                            <div class="import-menu" id="importMenu" style="display: none">
                                <div class="import-menu-body">
                                    <div style="position: relative; bottom: 44px; right: -426px; width: 0; height: 0">
                                        <svg viewBox="0 0 2 1" style="width: 28px; height: 14px;">
                                            <polyline fill="white" stroke="none" points="0,1 1,0 2,1"></polyline>
                                        </svg>
                                    </div>
                                    <div class="import-menu-btn file">
                                        <div></div>
                                        <img src="https://www.iconpacks.net/icons/2/free-file-icon-1453-thumb.png" style="height: 100%;">
                                    </div>
                                    <div class="import-menu-btn clear">
                                        <div></div>
                                    </div>
                                    <div class="import-menu-btn online">
                                        <img src="https://cdn-icons-png.flaticon.com/512/9205/9205302.png" style="height: 100%;">
                                        <div></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>`
                +
                `<div class="main-average-card" id="main-average-card">
                    <div class="average-display">
                        <div class="average-number" ${this.offline ? "style=\"padding-top: 0px;\"" : ""}>${Grade.display(this.average)}</div>
                        <div class="average-label"></div>
                    </div>
                    <div class="average-stats">
                        <div class="stat-item"><div class="stat-value">${this.grades.length}</div><div class="stat-label"></div></div>
                        <div class="stat-item"><div class="stat-value">${this.semesters.length}</div><div class="stat-label"></div></div>
                        <div class="stat-item"><div class="stat-value">${moduleStats.validated}/${moduleStats.total}</div><div class="stat-label"></div></div>
                    </div>
                </div>


                <div class="new-grades-card ${this.newGrades.length == 0 ? "none" : ""}">
                    <div class="new-grades-card-header ${this.newGrades.length == 0 ? "none" : ""}">
                        <div class="new-grades-card-title${this.newGrades.length == 0 ? " none" : ""} jura"></div>
                        <div style="display:flex; font-size: 15px; font-weight: 600; color: #2A2F72;${this.newGrades.length == 0 ? " display: none;" : ""}" >
                            <div class="new-grades-mark-as-read-text" style="display:flex"></div>
                            <div class="new-grades-mark-as-read" style="margin-right: 10px; cursor:pointer; font-size:25px; display:flex">✅</div>
                        </div>
                    </div>
                </div>

                <div class="controls-bar">
                    <div class="filter-tabs">
                        <div style="display: flex; align-items: center; padding: 0px 7px;">Semester Filter:</div>
                        ${Object
                            .keys(this.semesters)
                            .sort((a,b) => Number(a)-Number(b))
                            .map(s => `<button class="filter-tab ${Number(s) === this.currentSemester ? "active" : ""}" id="filter-tab-semester-${s}" data-filter="${s}">${Number(s) === 0 ? "All" : "S"+s}</button>`)
                            .join('')
                        }
                    </div>
                    <div style="display: flex; flex-direction: row; justify-content: center; align-items: center; gap: 8px;">
                        <div class="view-toggle">
                            <div class="jura" style="padding: 0px 5px 0px 8px; font-size: 14px; font-weight: 500"></div>
                            <button class="view-btn ${!this.compactView ? "active" : ""}" id="view-btn-detailed" data-view="detailed">📊</button>
                            <button class="view-btn ${this.compactView  ? "active" : ""}" id="view-btn-compact"  data-view="compact" >📋</button>
                        </div>
                        <div class="fold-toggle jura ${this.lang}"></div>
                    </div>
                </div>`
                +
                `<div class="drop-field remove-from-module${this.dragging ? " show" : ""}">
                    <div class="drop-field-remove-from-module-text top${new LanguageSensitiveObject({en: " en", fr: " fr"}).content}"></div>
                    <div class="drop-field-remove-from-module-minus">-</div>
                    <div class="drop-field-remove-from-module-text bottom${new LanguageSensitiveObject({en: " en", fr: " fr"}).content}"></div>
                    <div class="drop-field-remove-from-module-hitbox"></div>
                </div>

                <div class="content-area" id="contentArea"></div>

                <div class="drop-field create-module ${this.lang}${this.dragging ? " show" : ""}">
                    <div class="drop-field-create-module-text top ${this.lang}"></div>
                    <div class="drop-field-create-module-plus">+</div>
                    <div class="drop-field-create-module-text bottom ${this.lang}"></div>
                    <div class="drop-field-create-module-hitbox"></div>
                </div>

                `;
                
                this.html.innerHTML = innerHTML.trim().replaceAll("\n", " ");



                // Language Sensitive text in the Dashboard Header and Semester filter tab (which doesn't refresh on calling the generateContent() method)
                if (this.offline) {
                    const backupSubTitle = /** @type {HTMLElement} */ (document.querySelector(".offline-mode-subtitle"));
                    backupSubTitle.innerHTML = new LanguageSensitiveObject({
                        fr: `Les serveurs de l'ECAM sont actuellement inaccessibles ! ${this.grades.length > 0
                            ? "Pour l'instant, tu ne peux pas voir si tu as des nouvelles notes... En attendant, voici le tableau de bord en mode offline, tu as donc accès aux notes que j'ai gentiment sauvegardées dans le cache la dernière fois ! De rien ! <3"
                            : "Pour l'instant, tu ne peux pas voir tes notes... Tu peux quand même commencer à configurer tes modules, reviens quand les serveurs sont opérationnels pour voir tes notes !"
                        }`,
                        en: `ECAM's servers are currently down! ${this.grades.length > 0
                            ? "For now, you can't see if you have new grades... While waiting for the servers to be back up, here are the grades I nicely saved in your cache last time, so you can still see them even with the server down! You're welcome! <3"
                            : "For now, you can't see your grades... You can still start by configuring your modules, and come back once the servers are up again to see your grades!"
                        }`
                    }).content
                    ;
                }


                const dashTitle             = /** @type {HTMLElement} */ (document.querySelector(".dash-title-text"));
                const dashPatchNotesLink    = /** @type {HTMLElement} */ (document.querySelector(".patch-notes-link"));
                const dashSubtitle          = /** @type {HTMLElement} */ (document.querySelector(".dash-subtitle"));
                dashTitle.innerHTML         = new LanguageSensitiveObject({fr: "Tableau de Bord des Notes ECAM", en: "ECAM Grades Dashboard"}).content;
                dashPatchNotesLink.title    = new LanguageSensitiveObject({fr: "Aller voir les notes de cette mise à jour", en: "Go see this update's notes"}).content;
                dashSubtitle.innerHTML      = new LanguageSensitiveObject({fr: "Vue complète de vos résultats académiques !", en: "Complete view of your academic results!"}).content;

                const infoNotif     = document.querySelector(".temp-notif");
                if (infoNotif) {
                    infoNotif.classList.toggle("fr");
                    infoNotif.classList.toggle("en");
                }

                const frBtn = /** @type {HTMLElement} */ (document.querySelector("#fr-lang-btn"));
                const enBtn = /** @type {HTMLElement} */ (document.querySelector("#en-lang-btn"));
                frBtn.title = this.keyboardShortcuts.switchLanguage.key;
                enBtn.title = this.keyboardShortcuts.switchLanguage.key;

                const reportIssueBtn    = /** @type {HTMLElement} */ (document.querySelector(".issue.issue-btn"));
                const mailInfo          = /** @type {HTMLElement} */ (document.querySelector(".issue.mail-info"));
                const mailInfoText      = /** @type {HTMLElement} */ (document.querySelector(".over-header-btn-mail-info-text"));
                const mailInfoCopied    = /** @type {HTMLElement} */ (document.querySelector(".over-header-btn-copied-cue"));
                const shareConfig       = /** @type {HTMLElement} */ (document.querySelector(".issue.share-config"));
                const suggestIdea       = /** @type {HTMLElement} */ (document.querySelector(".issue.suggest-idea"));
                const reportIssue       = /** @type {HTMLElement} */ (document.querySelector(".issue.report-issue"));

                const helpMenu          = /** @type {HTMLElement} */ (document.querySelector(".over-header-btn.how-to-use-btn"));
                const docBtn            = /** @type {HTMLElement} */ (document.querySelector(".over-header-btn.doc-btn"));
                const keybindsBtn       = /** @type {HTMLElement} */ (document.querySelector(".over-header-btn.keybinds-btn"));
                const tutoBtn           = /** @type {HTMLElement} */ (document.querySelector(".over-header-btn.tuto-btn"));
                const firstStepsBtn     = /** @type {HTMLElement} */ (document.querySelector(".over-header-btn.first-steps-btn"));

                const settingsBtn       = /** @type {HTMLElement} */ (document.querySelector(".over-header-btn.settings-btn"));

                const newUserNotif      = /** @type {HTMLElement|null} */ (document.querySelector(".new-user-notif"));
                const newUserNotifText  = /** @type {HTMLElement|null} */ (document.querySelector(".new-user-notif-text"));

                reportIssueBtn  .title     = new LanguageSensitiveObject({fr: "Signaler...", en: "Report..."}).content;
                mailInfo        .title     = new LanguageSensitiveObject({fr: "Clique pour copier mon adresse email !", en: "Click to copy my email adress!"}).content;
                shareConfig     .title     = new LanguageSensitiveObject({fr: "Partage une configuration sur mon GitHub", en: "Share a configuration on my GitHub"}).content;
                suggestIdea     .title     = new LanguageSensitiveObject({fr: "Suggère une idée sur mon GitHub", en: "Suggest an idea on my GitHub"}).content;
                reportIssue     .title     = new LanguageSensitiveObject({fr: "Signale un problème sur mon GitHub", en: "Report an issue on my GitHub"}).content;

                helpMenu        .title     = new LanguageSensitiveObject({fr: "Comment s'en servir?", en: "How to use?"}).content;
                docBtn          .title     = new LanguageSensitiveObject({fr: "Aller vers la documentation", en: "Go to the documentation"}).content;
                keybindsBtn     .title     = new LanguageSensitiveObject({fr: "Voir les raccourcis clavier", en: "See the keyboard shortcuts"}).content;
                tutoBtn         .title     = new LanguageSensitiveObject({fr: "Démarrer le tutoriel", en: "Start the tutorial"}).content;
                firstStepsBtn   .title     = new LanguageSensitiveObject({fr: "Démarrer le tutoriel pour vos premiers pas", en: "Start the tutorial for your first steps"}).content;

                settingsBtn     .title     = new LanguageSensitiveObject({fr: "Ouvrir les paramètres", en: "Open the settings"}).content;

                if (newUserNotif) {
                    newUserNotif.title     = new LanguageSensitiveObject({fr: "Clique pour fermer", en: "Click to dismiss"}).content;
                }

                shareConfig     .innerHTML = new LanguageSensitiveObject({
                    fr: `Partager une config  ${this.createExternalLinkSymbol({margin: [0,0,0,4]})}`, 
                    en: `Share a config  ${this.createExternalLinkSymbol({margin: [0,0,0,4]})}`
                }).content;
                suggestIdea     .innerHTML = new LanguageSensitiveObject({
                    fr: `Suggérer une idée    ${this.createExternalLinkSymbol({margin: [0,0,0,4]})}`,
                    en: `Suggest an idea ${this.createExternalLinkSymbol({margin: [0,0,0,4]})}`
                }).content;
                reportIssue     .innerHTML = new LanguageSensitiveObject({
                    fr: `Signaler un problème ${this.createExternalLinkSymbol({margin: [0,0,0,4]})}`,
                    en: `Report an issue ${this.createExternalLinkSymbol({margin: [0,0,0,4]})}`
                }).content;
                mailInfoText    .innerHTML = new LanguageSensitiveObject({fr: "Par mail: baptiste.jacquin@ecam.fr 📋", en: "By mail: baptiste.jacquin@ecam.fr 📋"}).content;
                mailInfoCopied  .innerHTML = new LanguageSensitiveObject({fr: "Copié !", en: "Copied!"}).content;

                if (newUserNotifText) {
                    newUserNotifText.innerHTML = new LanguageSensitiveObject({
                        fr: "Bonjour! Première fois? Clique ici pour apprendre à utiliser cette extension! (Clique ici pour fermer)", 
                        en: "Hey! New here? Click here to find a tutorial on how to use this extension! (Click here to dismiss)"
                    }).content;
                }

                if (this.lang === "fr") {
                    mailInfo   .classList.replace("en", "fr");
                    shareConfig.classList.replace("en", "fr");
                    suggestIdea.classList.replace("en", "fr");
                    reportIssue.classList.replace("en", "fr");

                    docBtn       .classList.replace("en", "fr");
                    keybindsBtn  .classList.replace("en", "fr");
                    tutoBtn      .classList.replace("en", "fr");
                    firstStepsBtn.classList.replace("en", "fr");

                    document.querySelectorAll(".drop-module-card-insert-text, .drop-field-remove-from-module-text, .drop-field-create-module-text").forEach(dropFieldText => {
                        dropFieldText.classList.replace("en", "fr")
                    })
                    document.querySelectorAll(".online-cfg-picker-menu-dir-tree-header").forEach(dirTreeHeader => {
                        dirTreeHeader.classList.replace("en","fr")
                    })
                }
                else {
                    mailInfo   .classList.replace("fr", "en");
                    shareConfig.classList.replace("fr", "en");
                    suggestIdea.classList.replace("fr", "en");
                    reportIssue.classList.replace("fr", "en");

                    docBtn       .classList.replace("fr", "en");
                    keybindsBtn  .classList.replace("fr", "en");
                    tutoBtn      .classList.replace("fr", "en");
                    firstStepsBtn.classList.replace("fr", "en");
                    
                    document.querySelectorAll(".drop-module-card-insert-text, .drop-field-remove-from-module-text, .drop-field-create-module-text").forEach(dropFieldText => {
                        dropFieldText.classList.replace("fr", "en")
                    })
                    document.querySelectorAll(".online-cfg-picker-menu-dir-tree-header").forEach(dirTreeHeader => {
                        dirTreeHeader.classList.replace("fr","en")
                    })
                }


                const keybindsTableModalBody = document.querySelector("#keyboardShortcutListModalBody");
                if (keybindsTableModalBody) { this.appendKeyboardShortcutsList(keybindsTableModalBody); }

                const settingsModal = document.querySelector("#settingsModal");
                const settingsModalBody = document.querySelector("#settingsModalBody");
                if (settingsModal) { if (settingsModalBody) {settingsModalBody.remove()} this.appendSettingsModalBody(); }



                const importBtn     = /** @type {HTMLElement} */ (document.getElementById("importBtn"));
                const editModeBtn   = /** @type {HTMLElement} */ (document.getElementById("editModeBtn"));
                const exportBtn     = /** @type {HTMLElement} */ (document.getElementById("exportBtn"));
                importBtn   .innerHTML  = `${new LanguageSensitiveObject({fr: "Importer Config", en: "Import Config"}).content}<span class="btn-icon">⬇️</span>`;
                editModeBtn .innerHTML  = `<div style="display:flex; flex-direction:column; gap:3px"><span style="font-size:40px">🖊️</span><div class="jura">${
                    new LanguageSensitiveObject({fr: "Mode Édition", en: "Edit Mode"}).content
                }</div></div>`;
                exportBtn   .innerHTML  = new LanguageSensitiveObject({fr: "Exporter Config", en: "Export Config"}).content+`<span class="btn-icon">⬆️</span>`;
                editModeBtn .title      = new LanguageSensitiveObject({fr: "Maj+E", en: "Shift+E"}).content;
                if (this.editMode) {editModeBtn.classList.add('on')}
                else {editModeBtn.classList.remove('on')}

                const importMenu    = /** @type {HTMLElement} */ (document.getElementById("importMenu"));
                const importFile    = /** @type {HTMLElement} */ (importMenu.querySelector(".import-menu-btn.file"));
                const importClear   = /** @type {HTMLElement} */ (importMenu.querySelector(".import-menu-btn.clear"));
                const importOnline  = /** @type {HTMLElement} */ (importMenu.querySelector(".import-menu-btn.online"));

                importFile.children[0].innerHTML   = new LanguageSensitiveObject({fr: "Importer un fichier de configuration .json", en: "Import a .json configuration file"}).content;
                importClear.innerHTML              = new LanguageSensitiveObject({fr: "Effacer Config", en: "Clear Config"}).content;
                importClear.title                  = new LanguageSensitiveObject({fr: "Clique ici pour effacer ta configuration actuelle", en: "Click here to clear your current configuration"}).content;
                importOnline.children[1].innerHTML = new LanguageSensitiveObject({fr: "Obtenir une configuration en ligne", en: "Get a configuration online"}).content;

                const onlineCfgPickerHeader = document.querySelector(".online-cfg-picker-menu-header");
                if (onlineCfgPickerHeader) {
                    onlineCfgPickerHeader.innerHTML = new LanguageSensitiveObject({
                        fr: "Note: Choisir une configuration effacera les traces de configuration pré-existante de l'année correspondante, mais pas des autres années",
                        en: "Tip: Choosing a configuration will erase all traces of pre-existing configuration of the corresponding year, but not of the other years"
                    }).content;
                }


                const avgLabel = /** @type {HTMLElement} */ (document.querySelector(".average-label"));
                avgLabel.innerHTML  = `${Grade.denominator === 100 ? "%" : "/"+Grade.denominator} ${new LanguageSensitiveObject({fr: "Moyenne Générale", en: "Global Average"}).content}`;

                const statLabelsArray = document.querySelectorAll(".stat-label");
                statLabelsArray[0].innerHTML = new LanguageSensitiveObject({fr: "Notes", en: "Grades"}).content;
                statLabelsArray[1].innerHTML = new LanguageSensitiveObject({fr: "Semestres", en: "Semesters"}).content;
                statLabelsArray[2].innerHTML = new LanguageSensitiveObject({fr: "Modules Validés", en: "Validated module"}).content;

                const allFilterTabs = /** @type {NodeListOf<HTMLElement>} */ (document.querySelectorAll(`.filter-tab`));

                allFilterTabs.forEach(tab => {
                    if (tab.dataset.filter === "all") {
                        tab.innerHTML = new LanguageSensitiveObject({fr: "Tous", en: "All"}).content;
                    }

                    tab.title = new LanguageSensitiveObject({fr: "Maj+Flèche Droite/Gauche", en: "Shift+Left/Right Arrow"}).content;
                });

                /** @type {HTMLElement} */ (document.querySelector(`.view-toggle`)).children[0].innerHTML = new LanguageSensitiveObject({fr: `Basculer le mode d'affichage`, en: `Toggle display mode`}).content;
                /** @type {HTMLElement} */ (document.querySelector(`.fold-toggle`)).classList.replace(new LanguageSensitiveObject({fr: "fr", en: "en"}).content, this.lang);
                /** @type {HTMLElement} */ (/** @type {HTMLElement} */ (document.querySelector(`.view-toggle`)).children[0]).title = new LanguageSensitiveObject({fr: `Maj+D`, en: `Shift+D`}).content;
                /** @type {HTMLElement} */ (document.querySelector(`.fold-toggle`)).title = new LanguageSensitiveObject({fr: `Maj+F`, en: `Shift+F`}).content;


                const viewBtnsArray = /** @type {NodeListOf<HTMLElement>} */ (document.querySelectorAll(".view-btn"));
                viewBtnsArray[0].title = new LanguageSensitiveObject({fr: "Vue détaillée", en: "Detailed view"}).content;
                viewBtnsArray[1].title = new LanguageSensitiveObject({fr: "Vue compacte", en: "Compact view"}).content;

                const intranetSubtext = document.querySelector(".intranet-subtext");
                if (intranetSubtext) intranetSubtext.innerHTML = new LanguageSensitiveObject({fr: "Afficher le tableau des notes d'Espace ECAM", en: "Show ECAM Intranet's Grades Table"}).content;

                const updateNotif = document.querySelector(".update-available-notif-header");
                if (updateNotif) {
                    /** @type {HTMLElement} */ (updateNotif.querySelector(".update-available-notif-text")).innerHTML = new LanguageSensitiveObject({
                        fr: "NOUVELLE MISE À JOUR DU TABLEAU DE BORD DISPONIBLE ! v" + this.scriptVersion + " → v"+this.scriptGitVersion, 
                        en: "NEW DASHBOARD UPDATE AVAILABLE! v" + this.scriptVersion + " → v"+this.scriptGitVersion
                    }).content;

                    const updateAvailableNotifBtn = /** @type {HTMLElement} */ (updateNotif.querySelector(".update-available-notif-btns"));
                    updateAvailableNotifBtn.children[0].innerHTML = new LanguageSensitiveObject({
                        fr: "INSTALLER", 
                        en: "INSTALL"
                    }).content;
                    updateAvailableNotifBtn.children[1].innerHTML = new LanguageSensitiveObject({
                        fr: "Ignorer", 
                        en: "Ignore"
                    }).content;
                    /** @type {HTMLElement} */ (updateAvailableNotifBtn.children[1]).title = new LanguageSensitiveObject({
                        fr: "Ignorer pour aujourd'hui", 
                        en: "Ignore for today"
                    }).content;
                }

                const newGradesCard = /** @type {HTMLElement} */ (document.querySelector(".new-grades-card"));
                if (newGradesCard.children.length > 1) {
                    newGradesCard.children[1].remove()
                }

                /** @type {HTMLElement} */ (document.querySelector(".new-grades-card-title")).innerHTML = `
                    ${this.newGrades.length > 0
                        ? `${new LanguageSensitiveObject({
                            fr: `${this.newGrades.length} Nouvelle${ this.newGrades.length > 1 ? "s" : ""} Note${this.newGrades.length > 1 ? "s" : ""} !`,
                            en: `${this.newGrades.length} New Grade${this.newGrades.length > 1 ? "s" : ""}!`
                        }).content}`
                        : `${new LanguageSensitiveObject({
                            fr: `Pas de nouvelle note${this.offline ? ", que je sache (mode offline)" : ""}`,
                            en: `No new grade${this.offline ? ", as far as I know (offline mode)" : ""}`
                        }).content}`
                    }
                `;
                /** @type {HTMLElement} */ (document.querySelector(".new-grades-mark-as-read-text")).innerHTML  = new LanguageSensitiveObject({fr: "Marquer comme lu", en: "Mark as read"}).content;
                /** @type {HTMLElement} */ (document.querySelector(".new-grades-mark-as-read")).title           = new LanguageSensitiveObject({fr: "Marquer comme lu", en: "Mark as read"}).content;


                document.querySelectorAll(".selected-card-notif-div").forEach(notifDiv => {
                    notifDiv.children[2].innerHTML = new LanguageSensitiveObject({fr: `est sélectionné!`, en: `is selected!`}).content;
                })


                if (fadeIn) {
                    /** @type {HTMLElement} */ (this.html.parentElement).classList.add("fade-in");

                    clearTimeout(this?.timeouts?.renderFadeIn);
                    this.timeouts.renderFadeIn = setTimeout(() => {/** @type {HTMLElement} */ (this.html.parentElement).classList.remove("fade-in")}, 300);
                }


                return this;
            }



            
			//#region —— Icons



                // MARK: createDraggableIcon
                /**
                 * Creates a string representing the innerHTML of an SVG symbolizing a draggable element.
                 * 
                 * @param {string} source 
                 * @param {Object} [param1] 
                 * @param {number} [param1.size] 
                 * @param {number} [param1.width] 
                 * @param {number} [param1.height] 
                 * @param {number} [param1.fontSize] 
                 * @param {string} [param1.targetId] 
                 */
				createDraggableIcon(source="subject", {size=undefined, width=undefined, height=undefined, fontSize=undefined, targetId="none"}={targetId:"none"}) {
					return `
						<div
							class="drag-icon ${source}"
							data-targetid="${targetId}"
							style="
                                ${height || size ? `height:${height || size}px;` : ""} 
                                ${width || size ? `width:${width || size}px;` : ""} 
                                ${fontSize ? `font-size: ${fontSize || Math.floor((width !== undefined ? width : (size !== undefined ? size : 0))*0.75)}px` : ""}
                            "
							draggable="false"
						>☰</div>
					`.trim().replaceAll("\n", " ");
				}



                // MARK: createExternalLinkSymbol
                /**
                 * Creates a string representing the innerHTML of an SVG symbolizing an external link.
                 * 
                 * @param {Object} param0 
                 * @param {string} [param0.fillColor]
                 * @param {string} [param0.strokeColor]
                 * @param {number} [param0.size]
                 * @param {number|number[]} [param0.margin]
                 */
				createExternalLinkSymbol({fillColor="white", strokeColor="none", size=15, margin=0}={fillColor:"white", strokeColor:"none", size:15, margin:0}) {
					return `
                    <svg
						xmlns="http://www.w3.org/2000/svg"
						style="
							width: ${size}px;
							height: ${size}px;
							margin: ${
                                (Array.isArray(margin) ? margin : [margin])
                                .map(value => {if (!isNaN(Number(value))) {return `${value}px`}})
                                .join(" ")
                            };
							fill: ${fillColor};
							stroke: ${strokeColor};
							stroke-linecap: round;
							stroke-linejoin: round;
							stroke-width: 2;
						"
						viewBox="0 0 513 513"
					>
						<path style="d:path('
                            M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32h82.7L201.4 265.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0
                            L448 109.3V192c0 17.7 14.3 32 32 32s32-14.3 32-32V32c0-17.7-14.3-32-32-32H320z
                            M80 32C35.8 32 0 67.8 0 112V432c0 44.2 35.8 80 80 80H400c44.2 0 80-35.8 80-80V320c0-17.7-14.3-32-32-32s-32 14.3-32 32
                            V432c0 8.8-7.2 16-16 16H80c-8.8 0-16-7.2-16-16V112c0-8.8 7.2-16 16-16H192c17.7 0 32-14.3 32-32s-14.3-32-32-32H80z
                        ')"/>
					</svg>
                    `.trim().replaceAll("\n", " ");
					// viewBox="0 0 24 24" <path style="d:path('M15 3h6v6m-11 5L21 3m-3 10v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6')"/>
				}



                // MARK: appendCloseModalIcon
                /**
                 * Appends a close icon designed for modals to the given container.
                 * 
                 * @param {HTMLElement} container 
                 * @param {Object} [param1]
                 * @param {string} [param1.size]
                 * @param {string} [param1.sizeTransformScaleHover]
                 * @param {string} [param1.borderColor]
                 * @param {string} [param1.borderThickness]
                 * @param {string} [param1.borderRadius]
                 * @param {string} [param1.crossColor]
                 * @param {string} [param1.crossThickness]
                 * @param {string} [param1.crossLength]
                 * @param {string} [param1.crossStrokeLinecap]
                 * @param {string} [param1.borderColorHover]
                 * @param {string} [param1.borderThicknessHover]
                 * @param {string} [param1.borderRadiusHover]
                 * @param {string} [param1.crossColorHover]
                 * @param {string} [param1.crossThicknessHover]
                 * @param {string} [param1.crossLengthHover]
                 * @param {string} [param1.crossStrokeLinecapHover]
                 * @param {string} [param1.transitionTime]
                 * @param {string} [param1.additionalCSS]
                 */
				appendCloseModalIcon(container,
					//#region
					{
						size="28px",
						sizeTransformScaleHover="28px",

						borderColor="black",
						borderThickness="6px",
						borderRadius="50px",
						crossColor="#b70000",
						crossThickness="13px",
						crossLength="100",
						crossStrokeLinecap="round",

						borderColorHover="black",
						borderThicknessHover="6px",
						borderRadiusHover="45px",
						crossColorHover="#dd5454",
						crossThicknessHover="17px",
						crossLengthHover="110",
						crossStrokeLinecapHover="round",

						transitionTime="0.2s",

						additionalCSS="position: absolute; right: 4px; top: 4px;"
					}
					=
					{
						size:"28px",
						sizeTransformScaleHover:"28px",

						borderColor:"black",
						borderThickness:"6px",
						borderRadius:"50px",
						crossColor:"#b70000",
						crossThickness:"13px",
						crossLength:"100",
						crossStrokeLinecap:"round",

						borderColorHover:"black",
						borderThicknessHover:"6px",
						borderRadiusHover:"45px",
						crossColorHover:"#dd5454",
						crossThicknessHover:"17px",
						crossLengthHover:"110",
						crossStrokeLinecapHover:"round",

						transitionTime: "0.2s",

						additionalCSS:"position: absolute; right: 4px; top: 4px;"
					}
					//#endregion
				) {
					const additionalCSSPropList = additionalCSS.split(";").map(elem => {
						if (elem.length > 0) {
							const styleSeparation = elem.trim().split(":");
							if (styleSeparation[0].trim().split("-").length > 1 && !styleSeparation[0].trim().split("-")[0]) {
								const formatedStyleName = styleSeparation[0].trim();
								return {style: "custom property", name: formatedStyleName, value: styleSeparation[1].trim()}
							}
							else if (styleSeparation[0].trim().split("-").length > 1) {
								const formatedStyleName = styleSeparation[0].trim().split("-").map((sub, index) => {
									if (index>0)    {return sub[0].toUpperCase() + sub.slice(1)}
									else            {return sub}
								}).join("");
								return {style: "property", name: formatedStyleName, value: styleSeparation[1].trim()}
							}
							else {
								const formatedStyleName = styleSeparation[0].trim();
								return {style: "property", name: formatedStyleName, value: styleSeparation[1].trim()}
							}
						}
					})

					const closeModalIconId = document.querySelectorAll(".modal-close-btn").length;
					const closeModalIconContainer = document.createElement("div");
					closeModalIconContainer.className = "modal-close-btn-container";
					closeModalIconContainer.innerHTML = `
					<svg class="modal-close-btn" viewBox="0 0 100 100" data-id="${closeModalIconId}">
						<circle class="modal-close-btn-circle" style="
                            --border-color: ${borderColor}; 
                            --border-thickness: ${borderThickness}; 
                            --border-radius: ${borderRadius}; 
                            --border-color-hover: ${borderColorHover}; 
                            --border-thickness-hover: ${borderThicknessHover}; 
                            --border-radius-hover: ${borderRadiusHover}; 
                            cx: 50; 
                            cy: 50; 
                            transition: all ${transitionTime} ease;
                        "/>
						<path class="modal-close-btn-cross" style="
                            --cross-color:  ${crossColor};  
                            --cross-thickness:  ${crossThickness};  
                            --cross-length:  ${crossLength};  
                            --cross-color-hover:  ${crossColorHover};  
                            --cross-thickness-hover:  ${crossThicknessHover};  
                            --cross-length-hover:  ${crossLengthHover}; 
                            --cross-stroke-linecap: ${crossStrokeLinecap}; 
                            --cross-stroke-linecap-hover: ${crossStrokeLinecapHover}; 
                            --cross-path: '
                                M 50,50 l ${(Number(crossLength)/2)*Math.cos(1*Math.PI/4)},${(Number(crossLength)/2)*Math.sin(1*Math.PI/4)} 
                                M 50,50 l ${(Number(crossLength)/2)*Math.cos(3*Math.PI/4)},${(Number(crossLength)/2)*Math.sin(3*Math.PI/4)} 
                                M 50,50 l ${(Number(crossLength)/2)*Math.cos(5*Math.PI/4)},${(Number(crossLength)/2)*Math.sin(5*Math.PI/4)} 
                                M 50,50 l ${(Number(crossLength)/2)*Math.cos(7*Math.PI/4)},${(Number(crossLength)/2)*Math.sin(7*Math.PI/4)}
                            '; 
                            --cross-path-hover: '
                                M 50,50 l ${(Number(crossLengthHover)/2)*Math.cos(1*Math.PI/4)},${(Number(crossLengthHover)/2)*Math.sin(1*Math.PI/4)} 
                                M 50,50 l ${(Number(crossLengthHover)/2)*Math.cos(3*Math.PI/4)},${(Number(crossLengthHover)/2)*Math.sin(3*Math.PI/4)} 
                                M 50,50 l ${(Number(crossLengthHover)/2)*Math.cos(5*Math.PI/4)},${(Number(crossLengthHover)/2)*Math.sin(5*Math.PI/4)} 
                                M 50,50 l ${(Number(crossLengthHover)/2)*Math.cos(7*Math.PI/4)},${(Number(crossLengthHover)/2)*Math.sin(7*Math.PI/4)}
                            '; 
                            transition: all ${transitionTime} ease; 
                            /* transform: rotate(45deg) translate(20px, -50px); */
                        "/>
					</svg>
					`.trim().replaceAll("\n", " ");

					container.appendChild(closeModalIconContainer);
					closeModalIconContainer.style.setProperty("--modal-close-btn-container-size", size);
					closeModalIconContainer.style.setProperty("--modal-close-btn-container-transform-scale-hover", sizeTransformScaleHover);
					additionalCSSPropList.forEach(prop => {
						if (prop instanceof Object) {
							if (prop.style === "custom property") {
								closeModalIconContainer.style.setProperty(prop.name, prop.value);
							}
							else if (prop.style === "property") {
								// @ts-ignore
								closeModalIconContainer.style[prop.name] = prop.value;
							}
						}
					})

                    /** @type {HTMLElement|null} */             const closeModalIcon   = closeModalIconContainer.querySelector(".modal-close-btn");
                    /** @type {HTMLElement|undefined|null} */   const closeModalCross  = closeModalIcon?.querySelector(".modal-close-btn-cross");
                    /** @type {HTMLElement|undefined|null} */   const closeModalCircle = closeModalIcon?.querySelector(".modal-close-btn-circle");

					if (closeModalIcon) closeModalIcon.onmouseenter = () => {
						if (!document.querySelector(".focus-notif-fullscreen-effect.focus")) {
							closeModalIconContainer ?.classList?.add("hover");
							closeModalIcon          ?.classList?.add("hover");
							closeModalCross         ?.classList?.add("hover");
							closeModalCircle        ?.classList?.add("hover");
						}
					};
					if (closeModalIcon) closeModalIcon.onmouseleave = () => {
						if (!document.querySelector(".focus-notif-fullscreen-effect.focus")) {
							closeModalIconContainer ?.classList?.remove("hover");
							closeModalIcon          ?.classList?.remove("hover");
							closeModalCross         ?.classList?.remove("hover");
							closeModalCircle        ?.classList?.remove("hover");
						}
					};


                    return closeModalIcon
				}

                

                // MARK: showLoadingSymbol
                /** 
                 * Shows/Hides/Toggles the loading symbol when called depending on the argument `show`.
                 * 
                 * Default call: 
                 * ```
                 * this.showLoadingSymbol()
                 * ```
                 *
                 * @param {Boolean} [show] Optional, accepts true, false or undefined, to respectively show, hide or toggle the loading symbol.
                 */
                showLoadingSymbol(show=undefined) {
                    if (show === undefined) {
                        document.querySelector(".currently-loading")?.classList.toggle("show");
                        document.querySelectorAll(".loading-symbol").forEach(symbol => {symbol.classList.toggle("show")});
                    }
                    else if (show) {
                        document.querySelector(".currently-loading")?.classList.add("show");
                        document.querySelectorAll(".loading-symbol").forEach(symbol => {symbol.classList.add("show")});
                    }
                    else {
                        document.querySelector(".currently-loading")?.classList.remove("show");
                        document.querySelectorAll(".loading-symbol").forEach(symbol => {symbol.classList.remove("show")});
                    }
                }

			//#endregion -Icons

        //#endregion — Frontend






        //#region — Cache methods







            // MARK: cacheModuleConfig()
            /**
             * Saves the {@link ModuleConfig} of the user into its cache.
             * 
             * @param {ModuleConfig} [moduleConfig] The configuration of the {@link Module}s of the user. Leave undefined to use {@link ECAMDashboard.moduleConfig} directly.
             */
            cacheModuleConfig(moduleConfig=undefined) {
                localStorage.setItem(
                    ECAMDashboard.cacheKeys.moduleConfig, 
                    JSON.stringify(moduleConfig ? moduleConfig : this.moduleConfig, (key, value) => { if (key === "__object__") return undefined; else return value; })
                );

                return this;
            }



            // MARK: retrieveCachedModuleConfig()
            /**
             * Attempts to find in the cache of the user a moduleConfig v3, and prepares the moduleConfig object.
             * If no cache item exists under this key, tries to get an old moduleConfig from the cache, and translates it before saving it as a moduleConfig v3.
             * 
             * @returns {ModuleConfig}
             */
            retrieveCachedModuleConfig() {

                let out = this.moduleConfig;
                const moduleConfigStringified = localStorage.getItem(ECAMDashboard.cacheKeys.moduleConfig);

                if (moduleConfigStringified) {
                    // Preparing the Semester, Module and Subject objects from the moduleConfig
                    try { out = JSON.parse( moduleConfigStringified ); }
                    catch(e) { out = {} }

                    for (const _sem of Object.keys(out)) {
                        const sem = parseInt(_sem);
                        const semesterObj = this.ensureSemester(sem);
                        out[sem].__object__ = semesterObj;

                        for (const module of Object.keys(out[sem].modules)) {
                            const moduleObj = this.ensureModule(module, semesterObj);
                            out[sem].modules[module].__object__ = moduleObj;

                            for (const subjectEntry of Object.entries(out[sem].modules[module].subjects)) {
                                const subjectObj = this.ensureSubject(subjectEntry[0], moduleObj, semesterObj, subjectEntry[1].coefficient);
                                out[sem].modules[module].subjects[subjectEntry[0]].__object__ = subjectObj;
                            }
                        }
                    }

                }
                else {
                    // Couldn't find a moduleConfig v3, trying now to get an old moduleConfig
                    const oldModuleConfigStringified = localStorage.getItem("ECAM_DASHBOARD_MODULE_CONFIG");

                    if (oldModuleConfigStringified) {
                        // If old moduleConfig found, translate it to v3 and prepare the Semester, Module and Subject objects from it
                        const oldModuleConfig = JSON.parse(oldModuleConfigStringified || "{}") || {};

                        for (const _sem of Object.keys(oldModuleConfig)) {
                            const sem = parseInt(_sem);
                            const semesterObj = this.ensureSemester(sem);

                            out[sem] = {
                                "__object__": semesterObj, 
                                "__modules__": [],
                                "modules": {}
                            };

                            for (const moduleEntry of Object.entries(oldModuleConfig[sem])) {

                                if (moduleEntry[0] == "__modules__") out[sem].__modules__ = moduleEntry[1];
                                else {
                                    const moduleObj = this.ensureModule(moduleEntry[0], semesterObj);

                                    out[sem].modules[moduleEntry[0]] = {
                                        "__object__": moduleObj,
                                        "__subjects__": [],
                                        "subjects": {}
                                    };

                                    for (const subjectEntry of Object.entries(moduleEntry[1])) {

                                        if (subjectEntry[0] == "subjects") out[sem].modules[moduleEntry[0]].__subjects__ = subjectEntry[1];
                                        else if (subjectEntry[0] == "coefficients") {
                                            for (const entry of Object.entries(subjectEntry[1])) {
                                                const subjectObj = this.ensureSubject(entry[0], moduleObj, semesterObj, entry[1]);

                                                out[sem].modules[moduleEntry[0]].subjects[entry[0]] = {
                                                    "__object__": subjectObj,
                                                    "coefficient": entry[1]
                                                };
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }

                    this.cacheModuleConfig(out);
                    // TODO: localStorage.removeItem("ECAM_DASHBOARD_MODULE_CONFIG");

                }

                return out;
            }






            // MARK: cacheSimGrades()
            // TODO
            /**
             * Saves the simulated {@link Grade}s into the cache of the user.
             * 
             * @param {Grade[]} [grades] The {@link Grade}s to save into the cache of the user. Leave undefine to use {@link ECAMDashboard.simGrades} directly.
             */
            cacheSimGrades(grades=undefined) {
                localStorage.setItem(
                    ECAMDashboard.cacheKeys.simGrades, 
                    Array(grades ? grades : this.sim).join(" "+Grade.gradesSeparator+" ")
                );
                return this;
            }



            // MARK: retrieveCachedSimGrades()
            /**
             * Retrieves the simulated {@link Grade}s from the cache of the user.
             * 
             * @returns {Grade[]} The simulated {@link Grade}s parsed from the user's cache.
             */
            retrieveCachedSimGrades() {
                /** @type { Grade[] } */
                let newSim = [];

                /** @type {string|null} */
                let simGradesStringified = "[]";
                try { simGradesStringified = localStorage.getItem(ECAMDashboard.cacheKeys.simGrades); }
                catch(e) {}

                if (simGradesStringified) {
                    simGradesStringified
                    .trim()
                    .substring(1, simGradesStringified.length-1)
                    .split(Grade.gradesSeparator)
                    .forEach(g => {
                        const parsedGrade = this.gradeFromString(g);
                        if (parsedGrade) newSim.push(parsedGrade);
                    })
                }


                if (newSim.length == 0) {
                    /**
                     * @type {{
                     *      [semesterNumber: number]: {
                     *          [moduleName: string]: {
                     *              [subjectName: string]: [{
                     *                  "grade": number, 
                     *                  "coef": number, 
                     *                  "classAvg": number | " — ", 
                     *                  "semester": number, 
                     *                  "subject": string, 
                     *                  "type": string, 
                     *                  "__sim": boolean, 
                     *                  "libelle": string, 
                     *                  "prof": string,
                     *                  "date": string,
                     *                  "id": number
                     *              }]
                     *          }
                     *      }
                     * }}
                     */
                    const oldSim = JSON.parse( localStorage.getItem("ECAM_DASHBOARD_SIM_GRADES") || "{}" ) || {};

                    for (const sem of Object.values(oldSim)) {
                        for (const mod of Object.entries(sem)) {
                            for (const subj of Object.values(mod[1])) {
                                for (const grade of Object.values(subj)) {
                                    const g = grade;
                                    const simGrade = this.addGrade(
                                        g.grade,
                                        g.subject,
                                        mod[0],
                                        g.semester,
                                        g.coef,
                                        g.type,
                                        g.__sim,
                                        g.classAvg === " — " ? undefined : g.classAvg,
                                        g.prof,
                                        g.date,
                                        g.id
                                    );

                                    if (simGrade) newSim.push(simGrade);
                                }
                            }
                        }
                    }

                    this.cacheSimGrades(newSim)
                    // TODO: localStorage.removeItem("ECAM_DASHBOARD_SIM_GRADES");
                }


                return newSim;
            }






            // MARK: cacheSettings()
            /**
             * Saves the {@link Settings} that have changes from their default value into the user's cache.
             * 
             * @param {Settings} [settings] The {@link Settings} to save into the user's cache.
             */
            cacheSettings(settings=undefined) {
                localStorage.setItem(
                    ECAMDashboard.cacheKeys.settings, 
                    (settings ? settings?.toCacheString() : this.settings?.toCacheString()) || "[]"
                );
                return this;
            }



            // MARK: retrieveCachedSettings()
            /**
             * Retrieves the {@link Settings} saved in the user's cache.
             * 
             * @returns {Settings} The {@link Settings} parsed from the user's cache.
             */
            retrieveCachedSettings() {

                const cachedSettings = localStorage.getItem(ECAMDashboard.cacheKeys.settings);
                let out;

                if (cachedSettings) {
                    out = new Settings(JSON.parse(cachedSettings));
                }
                else {
                    out = new Settings(JSON.parse(localStorage.getItem('ECAM_DASHBOARD_SETTINGS') || "{}", (_, value) => {
                        delete value.parents;
                        delete value.children;
                        return value?.value !== undefined ? value.value : value;
                    }));

                    this.cacheSettings(out);
                    // TODO: localStorage.removeItem('ECAM_DASHBOARD_SETTINGS');
                }

                return out;
            }




            // MARK: cacheKeyboardShortcuts
            /**
             * Saves the {@link KeyboardShortcuts} configuration into the user's cache.
             * 
             * @param {KeyboardShortcuts} [keyboardShortcuts] The {@link KeyboardShortcuts} configuration to save into the user's cache.
             */
            cacheKeyboardShortcuts(keyboardShortcuts=undefined) {
                localStorage.setItem(
                    ECAMDashboard.cacheKeys.keyboardShortcuts,
                    keyboardShortcuts ? keyboardShortcuts.toCacheString() : this.keyboardShortcuts.toCacheString()
                );
            }



            // MARK: retrieveCachedKeyboardShortcuts
            /**
             * Retrieves the {@link KeyboardShortcuts} configuration saved in the user's cache.
             * 
             * @returns {KeyboardShortcuts} The {@link KeyboardShortcuts} parsed from the user's cache.
             */
            retrieveCachedKeyboardShortcuts() {
                const stringifiedKeyboardShortcuts = localStorage.getItem(ECAMDashboard.cacheKeys.keyboardShortcuts);
                const parsedKeyboardShortcuts = JSON.parse(stringifiedKeyboardShortcuts || "{}");
                const out = new KeyboardShortcuts(parsedKeyboardShortcuts);

                this.cacheKeyboardShortcuts(out)
                return out;
            }



        //#endregion — Cache methods



    //#endregion — methods —

}
/** @type {any} */ (globalThis).ECAMDashboard = ECAMDashboard;


// MARK: ——————————————————
;












// MARK: ——————————————————
;








//#region ====  DASHBOARD   STARTUP  ====



    const error =
        (window.location.pathname === "/c/portal/login" && window.location.search.match(/redirect/) ? "servers are down" : undefined)
        ||
        (window.location.pathname !== "/group/education/notes" ? "not in grades" : undefined)
        ||
        false
    ;

    if (!error) {
        window.onload = () => {

            const greyGridTable = /** @type {HTMLElement} */ (document.querySelector(".greyGridTable"));
            const intranetFold = document.createElement("div");
            intranetFold.className = "intranet-fold";
            intranetFold.innerHTML = `
                <div class="intranet-text">
                    <div class="intranet-toggle fold-icon">△</div>
                    <div class="semester-name jura">
                        <div class="intranet-subtext"></div>
                    </div>
                    <div class="intranet-toggle fold-icon">△</div>
                </div>
            `;
            document.querySelector("#currentNote")?.insertBefore(intranetFold, greyGridTable);

            intranetFold.onclick = (e) => {
                const header            = /** @type {HTMLElement} */ (e.target)?.closest('.intranet-fold');
                const intranetTable     = /** @type {HTMLElement} */ (document.querySelector('.greyGridTable'));
                const intranetToggle    = /** @type {NodeListOf<HTMLElement>} */ (header?.querySelectorAll('.intranet-toggle'));

                intranetToggle.forEach(t => {
                    if (t.previousElementSibling == null){
                        t.classList.toggle('openLeft')
                    } else {
                        t.classList.toggle('openRight');
                    }
                });

                if (intranetTable?.style)
                if (intranetTable.style.display == 'none') {
                    intranetTable.style.display = 'block';
                } else {
                    intranetTable.style.display = 'none';
                }
            }

            greyGridTable.style.display = "none";

            /** @type {any} */ (globalThis).ecamDash = ECAMDashboard.initInstance(error);
        };
    }
    else if (error === "servers are down") {
        document.body.style.background = "#a1a1a1";

        /** @type {any} */ (globalThis).ecamDash = ECAMDashboard.initInstance(true);
    }
    else {
        console.log("Looking somewhere else than in the grades: showing only the \"Notes\" button in the dockbar.");
        window.onload = () => {
            const notes = document.createElement("li");
            notes.className = "private-community";
            notes.title     = "Notes";
            notes.innerHTML = `<a href="/group/education/notes"><span class="site-name">Notes</span></a>`;

            const shortcutsBar = /** @type {HTMLElement} */ (document.querySelector("#ecam-place-menu"));
            shortcutsBar.querySelector(".taglib-my-places")?.appendChild(notes);
        }
    }

    // delete /** @type {any} */ (globalThis).ECAMDashboard

//#endregion 

// MARK: _________________________________________