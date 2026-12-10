class SnackbarBus {
  constructor() {
    this.listeners = [];
    this.permissionListeners = []; // Specific listeners for permission errors
  }

  // Original method - for regular snackbars
  subscribe(callback) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(cb => cb !== callback);
    };
  }

  emit(message, severity = "info") {
    // Check if it's a permission error object
    if (severity === "permission_error" && message && typeof message === "object") {
      this.permissionListeners.forEach((cb) => cb(message.data || message));
    } else {
      // Regular snackbar
      this.listeners.forEach((cb) => cb(message, severity));
    }
  }

  // Specific subscription for permission errors
  subscribePermissionError(callback) {
    this.permissionListeners.push(callback);
    return () => {
      this.permissionListeners = this.permissionListeners.filter(cb => cb !== callback);
    };
  }
}

export const snackbarBus = new SnackbarBus();