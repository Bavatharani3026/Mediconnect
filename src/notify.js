import { supabase } from './db';

export async function notify(userId, message, remindAt) {
  await supabase.from('notifications').insert({ user_id: userId, message });
  try {
    const N = require('expo-notifications');
    N.setNotificationHandler({ handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }) });
    await N.setNotificationChannelAsync('default', { name: 'default', importance: N.AndroidImportance.HIGH });
    if (!(await N.requestPermissionsAsync()).granted) return;
    await N.scheduleNotificationAsync({ content: { title: 'MediConnect', body: message }, trigger: null });
    if (remindAt && remindAt > new Date()) {
      return await N.scheduleNotificationAsync({ content: { title: 'Appointment reminder', body: message }, trigger: { type: 'date', date: remindAt } });
    }
  } catch (e) {
    console.log('Device notification unavailable:', e.message);
  }
}

export async function cancelReminder(appointmentId) {
  try {
    const N = require('expo-notifications');
    const all = await N.getAllScheduledNotificationsAsync();
    for (const n of all) {
      if (n.content.body.includes(`#${appointmentId} `)) await N.cancelScheduledNotificationAsync(n.identifier);
    }
  } catch (e) {
    console.log(e.message);
  }
}
