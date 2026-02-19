const SingletonClosure = (() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let instance: any;

    function createInstance() {
        return { theme: 'light' }
    }

    return {
        getInstance: () => {
            if (!instance) {
                instance = createInstance()
            }
            return instance
        }
    }
})();

const obj1 = SingletonClosure.getInstance()