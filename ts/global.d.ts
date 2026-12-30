// global.d.ts
export {}


declare global {

    // MARK: Object
    interface Object {

        /**
         * Checks whether ***this*** is a function that can be used to construct an Object.
         *
         * @param {Function} value The Function to verify.
         * @returns `true` if ***this*** is a function that can be used to construct an Object, `false` otherwise.
         */
        isConstructible(): boolean


        /**
         * Checks whether ***this*** is a class.
         *
         * @returns `true` if ***this*** is a class, `false` otherwise.
         */
        isClass(): boolean


        /**
         * Checks whether ***this*** is an {@link IArguments}.
         *
         * @returns `true` if ***this*** is an {@link IArguments}, `false` otherwise.
         */
        isArguments(): boolean

    }


    // MARK: IArguments
    interface IArguments {


        /**
         * Checks whether ***this*** is an {@link IArguments}.
         *
         * @returns `true` if ***this*** is an {@link IArguments}, `false` otherwise.
         */
        isArguments(): boolean
    }


    // MARK: String
    interface String {

        /**
         * Replaces every whitespace character in ***this*** string by a single dash.
         * @returns {string} ***This*** string after replacing every whitespace by a single dash.
         */
        replaceSpacesWithDashes(): string

    }



    // MARK: KeyboardEvents
    interface KeyboardEvent {

        /**
         * Returns the string representation of ***this*** {@link KeyboardEvent}.
         *
         * ```
         * `${"repeated "|""}${"alt + "|""}${"ctrl + "|""}${"shift + "|""}${"meta + "|""}${this.key}`
         * ```
         */
        toString(): string

        /**
         * Returns the string representation of ***this*** {@link KeyboardEvent}.
         *
         * ```
         * RegExp(`(?<repeat>${"repeated "|""})(?<alt>${"alt + "|""})(?<ctrl>${"ctrl + "|""})(?<shift>${"shift + "|""})(?<meta>${"meta + "|""})(?<key>${this.key})`)
         * ```
         *
         * When matching a string against the {@link RegExp} returned by ***this*** method,
         * the groups of the {@link RegExpMatchArray} resulting the said match may be accessed by calling
         * (with X being one of `["repeat", "alt", "ctrl", "shift", "meta", "key"]`):
         * ```
         * this.toRegExp().groups[X]
         * ```
         */
        toRegExp(): RegExp
    }


    // MARK: Function
    interface Function {

        /**
         * Gives the arguments of ***this*** {@link Function}.
         *
         * @param {IArguments} [args] The callee's `arguments` object.
         * @param {(string | Function | (string|Function)[])[]} [allowedTypes] One entry per parameter.
         * @returns {string[] | Object<string, {value?: any, allowedTypes?: any}>}
         * With neither `args` nor `allowedTypes`: an ordered array of parameter names.
         *
         * Otherwise: an object keyed by parameter name (in declaration order), each holding
         * a `value` (when `args` is a real arguments object) and/or `allowedTypes` (when
         * `allowedTypes` is a well-formed allowedTypes array) — whichever were actually given.
         */
        getArguments(args?: IArguments, allowedTypes?: string | (new (...args: any[]) => any) | (string | (new (...args: any[]) => any))[]):
        {[name: string]: { "value": any, "allowedTypes"?: string | (new (...args: any[]) => any) | (string | (new (...args: any[]) => any))[] }} | string[]


        /**
         * Gives the `index`'th argument of ***this*** {@link Function}.
         *
         * @param {number} index Position of the parameter to fetch.
         * @param {IArguments} [args] The callee's `arguments` object.
         * @returns {string | [string, {value: any}]} Without `args`: just the parameter's name. With `args`: an `[name, {value}]` entry.
         */
        getArgument(index:number, args?: IArguments):
        [string, { "value": any, "allowedTypes": string | (new (...args: any[]) => any) | (string | (new (...args: any[]) => any))[] }] | any


        /**
         * Finds the first `[name, {value, allowedTypes}]` entry whose captured value is `value`.
         *
         * @param {IArguments} args The callee's `arguments` object.
         * @param {any} value The value to look for.
         * @param {string | (new (...args: any[]) => any) | (string | (new (...args: any[]) => any))[]|undefined} [allowedTypes]
         * @returns {[string, {value: any, allowedTypes?: any}]}
         * @throws {Error} If no parameter currently holds `value`.
         */
        getArgumentFromValue(args: IArguments, value: any, allowedTypes?: string | (new (...args: any[]) => any) | (string | (new (...args: any[]) => any))[]):
        [string, { "value": any, "allowedTypes": string | (new (...args: any[]) => any) | (string | (new (...args: any[]) => any)) }]

    }

}

