# Push Notifications Setup Guide

This guide will help you set up push notifications for your Capacitor app using Firebase Cloud Messaging (FCM).

## Prerequisites

1. A Firebase project
2. Google Services configuration file (`google-services.json`)
3. Capacitor project with Android platform

## Step 1: Firebase Project Setup

1. Go to the [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select an existing one
  3. Add an Android app to your Firebase project:
   - Package name: `com.sampleapp`
   - App nickname: "Sample App"
   - Debug signing certificate SHA-1 (optional for now)

## Step 2: Download Configuration File

1. Download the `google-services.json` file from Firebase Console
2. Place it in the `android/app/` directory of your project
3. Replace the placeholder file with your actual configuration

## Step 3: Firebase Console Configuration

### Enable Cloud Messaging

1. In Firebase Console, go to **Project Settings**
2. Navigate to **Cloud Messaging** tab
3. Note down your **Server Key** (you'll need this for your backend)

### Create Notification Topics (Optional)

You can create topics for different types of notifications:
- `general` - General app notifications
- `rides` - Ride-related notifications
- `chat` - Chat message notifications

## Step 4: Backend Integration

### API Endpoint for Token Registration

Your backend should have an endpoint to register FCM tokens:

```javascript
// Example endpoint: POST /api/notifications/register
{
  "token": "fcm_token_here",
  "platform": "android",
  "appVersion": "1.0.0",
  "userId": "user_id_here" // Optional
}
```

### Sending Notifications

Use Firebase Admin SDK or FCM REST API to send notifications:

```javascript
// Example using Firebase Admin SDK
const admin = require('firebase-admin');

const message = {
  notification: {
    title: 'New Ride Request',
    body: 'You have a new ride request from John Doe'
  },
  data: {
    route: 'ride',
    rideId: '123',
    type: 'new_request'
  },
  token: 'fcm_token_here'
};

admin.messaging().send(message);
```

## Step 5: Testing Notifications

### Using Firebase Console

1. Go to **Cloud Messaging** in Firebase Console
2. Click **Send your first message**
3. Fill in the notification details:
   - Title: "Test Notification"
   - Body: "This is a test notification"
   - Target: Select your app
4. Send the message

### Using cURL

```bash
curl -X POST -H "Authorization: key=YOUR_SERVER_KEY" \
     -H "Content-Type: application/json" \
     -d '{
       "to": "FCM_TOKEN_HERE",
       "notification": {
         "title": "Test Notification",
         "body": "This is a test notification"
       },
       "data": {
         "route": "chat",
         "chatId": "123"
       }
     }' \
     https://fcm.googleapis.com/fcm/send
```

## Step 6: Build and Test

1. Build your app:
   ```bash
   npm run build
   npx cap sync android
   ```

2. Run on device:
   ```bash
   npx cap run android
   ```

3. Test notifications by sending them from Firebase Console

## Configuration Options

### Notification Types

The app supports different notification types with navigation:

- **Chat notifications**: Navigate to specific chat
- **Ride notifications**: Navigate to ride details
- **General notifications**: Show in-app toast

### Customization

You can customize the notification behavior by modifying:

- `src/services/NotificationService.ts` - Core notification logic
- `src/context/NotificationContext.tsx` - React context
- `src/components/common/NotificationToast/NotificationToast.tsx` - UI component

## Troubleshooting

### Common Issues

1. **Notifications not showing**: Check if permissions are granted
2. **Token not received**: Verify Firebase configuration
3. **App crashes**: Check Android logs for errors

### Debug Steps

1. Check console logs for registration success/error
2. Verify `google-services.json` is in correct location
3. Ensure app has notification permissions
4. Test with Firebase Console first

### Logs to Check

```bash
# Android logs
adb logcat | grep -i firebase
adb logcat | grep -i notification
```

## Security Considerations

1. **Server Key**: Keep your Firebase Server Key secure
2. **Token Validation**: Validate tokens on your backend
3. **Rate Limiting**: Implement rate limiting for notification sending
4. **User Consent**: Always request permission before sending notifications

## Additional Features

### Silent Notifications

For data-only notifications (no UI):

```javascript
const message = {
  data: {
    route: 'sync',
    timestamp: Date.now().toString()
  },
  token: 'fcm_token_here'
};
```

### Rich Notifications

For notifications with images:

```javascript
const message = {
  notification: {
    title: 'New Message',
    body: 'You have a new message',
    image: 'https://example.com/image.jpg'
  },
  data: {
    route: 'chat',
    chatId: '123'
  },
  token: 'fcm_token_here'
};
```

### Topic Subscriptions

Subscribe users to topics for targeted notifications:

```javascript
// Subscribe to ride notifications
await notificationService.subscribeToTopic('rides');

// Subscribe to chat notifications
await notificationService.subscribeToTopic('chat');
```

## Support

If you encounter issues:

1. Check the [Capacitor Push Notifications documentation](https://capacitorjs.com/docs/apis/push-notifications)
2. Review [Firebase Cloud Messaging documentation](https://firebase.google.com/docs/cloud-messaging)
3. Check Android logs for detailed error messages 