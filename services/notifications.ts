import * as Notifications from 'expo-notifications';

export async function
requestNotificationPermission() {

  const { status } =

    await Notifications
      .requestPermissionsAsync();

  return status === 'granted';
}

export async function
sendClimateNotification({

  title,

  body,
}: {

  title: string;

  body: string;
}) {

  await Notifications
    .scheduleNotificationAsync({

      content: {

        title,

        body,
      },

      trigger: null,
    });
}