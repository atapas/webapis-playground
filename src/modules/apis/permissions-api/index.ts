export const hasSupport = (): boolean => {
  /**
   * Check if the `API` has support
   */

  return Boolean('permissions' in navigator);
};

export const permissionDescriptors: Record<string, object> = {
  'background-sync': { name: 'background-sync' },
  'clipboard-read': { name: 'clipboard-read' },
  'clipboard-write': { name: 'clipboard-write' },
  geolocation: { name: 'geolocation' },
  'local-fonts': { name: 'local-fonts' },
  microphone: { name: 'microphone' },
  camera: { name: 'camera' },
  notifications: { name: 'notifications' },
  'payment-handler': { name: 'payment-handler' },
  /**
   * For the push permissions you can also specify: userVisibleOnly Optional
   * Indicates whether you want to show a notification for every message or be able to send silent push notifications.
   * The default is false.
   */
  push: { name: 'push', userVisibleOnly: true },
  'captured-surface-control': { name: 'captured-surface-control' },
  'display-capture': { name: 'display-capture' },
  'screen-wake-lock': { name: 'screen-wake-lock' },
  accelerometer: { name: 'accelerometer' },
  gyroscope: { name: 'gyroscope' },
  magnetometer: { name: 'magnetometer' },
  'ambient-light-sensor': { name: 'ambient-light-sensor' },
  'storage-access': { name: 'storage-access' },
  'top-level-storage-access': { name: 'top-level-storage-access' },
  'persistent-storage': { name: 'persistent-storage' },
  /**
   * For the midi permission you can also specify: sysex Optional
   * Indicates whether you need and/or receive system exclusive messages.
   * The default is false.
   */
  midi: { name: 'midi', sysex: false },
  'window-management': { name: 'window-management' },
};

async function run(permissionName: string, setState: Function) {
  if (!hasSupport()) {
    console.log('The Permissions API is Not Supported');
    return;
  }

  const descriptor = permissionDescriptors[permissionName];
  if (!descriptor) {
    alert(`Invalid permission name! "${permissionName}"`);
    return;
  }

  try {
    const permission = await navigator.permissions.query(descriptor as never);
    setState(permissionName, permission.state);

    // If you need to listen for when the permission change
    const eventHandler = () => {
      const prompt = confirm(
        `Permission Changed: ${permissionName} = ${permission.state}\n\nPress "Ok" to cancel even\nPress "Cancel" to keep listening to this change event`
      );

      setState(permissionName, permission.state);

      if (prompt) {
        // Always remember to cleanup your events
        permission.removeEventListener('change', eventHandler);
      }
    };

    // Use case: If a permission is denied and you notify the user to grant the permission
    // You can listen for the event when the user grant the permission, then do something immediately like checking the user current location etc.
    permission.addEventListener('change', eventHandler);
  } catch (err) {
    const error = err as Error;
    alert(error.message);
  }
}

export default run;
