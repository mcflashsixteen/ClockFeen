class Model {
    constructor() {
      this.state = {
        now: new Date(),
        targetTime: null,
        theme: "light"
      };
    }

    setReactState(updatedState) {
      this.state = { ...this.state, ...updatedState };
      this.tellViewToUpdate();
    }

    setUpdater(updatingFunction){
      this.tellViewToUpdate = updatingFunction
    }

    getState() {
      return this.state;
    }
  }

  export default Model;
