class Control {
    constructor(model) {
      this.model = model;
      this.timerId = null;
    }

    setView(view) {
      this.view = view;
      this.model.setUpdater(this.view.forceUpdate.bind(this.view))
      return this;
    }

    startClock() {
      if (this.timerId) return;
      this.tick();
      this.timerId = setInterval(() => this.tick(), 1000);
    }

    stopClock() {
      clearInterval(this.timerId);
      this.timerId = null;
    }

    tick() {
      this.model.setReactState({ now: new Date() });
    }

    timeInputHandler(value) {
      if (!value) {
        this.model.setReactState({ targetTime: null });
        return;
      }
      const [hours, minutes] = value.split(":").map(Number);
      const now = new Date();
      const target = new Date(now);
      target.setHours(hours, minutes, 0, 0);
      if (target <= now) {
        target.setDate(target.getDate() + 1);
      }
      this.model.setReactState({ targetTime: target, now });
    }

    themeButtonHandler() {
      const { theme } = this.model.getState();
      this.model.setReactState({ theme: theme === "light" ? "dark" : "light" });
    }

    getTimeParts() {
      const { now } = this.model.getState();
      const hours = now.getHours();
      return {
        time: `${hours % 12 || 12}:${this.pad(now.getMinutes())}`,
        period: hours < 12 ? "AM" : "PM"
      };
    }

    getCountdownString() {
      const { now, targetTime } = this.model.getState();
      if (!targetTime) return "------";

      const secondsLeft = Math.max(0, Math.ceil((targetTime - now) / 1000));
      if (secondsLeft === 0) return "Time's up!";

      const hours = Math.floor(secondsLeft / 3600);
      const minutes = Math.floor((secondsLeft % 3600) / 60);
      const seconds = secondsLeft % 60;
      return `${this.pad(hours)}:${this.pad(minutes)}:${this.pad(seconds)}`;
    }

    pad(number) {
      return String(number).padStart(2, "0");
    }
  }

  export default Control;
