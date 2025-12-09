# Repro for issue 9600

## Versions

firebase-tools: 14.27.0<br>
npm ls:

```
functions@ /Users/alejandromarco/Desktop/firebase-tools/issues/9600/functions
├── firebase-admin@13.6.0
├── firebase-functions-test@3.4.1
└── firebase-functions@7.0.1
```

## Steps to reproduce

1. Install dependencies
   - Run `cd functions`
   - Run `npm i`
   - Run `cd../`
2. Run `firebase deploy --only functions --project PROJECT_ID`
   - Errors with

```
$ firebase deploy --only functions --project PROJECT_ID

=== Deploying to 'PROJECT_ID'...

i  deploying functions
i  functions: preparing codebase default for deployment
i  functions: ensuring required API cloudfunctions.googleapis.com is enabled...
i  functions: ensuring required API cloudbuild.googleapis.com is enabled...
i  artifactregistry: ensuring required API artifactregistry.googleapis.com is enabled...
i  functions: Loading and analyzing source code for codebase default to determine what to deploy
Serving at port 8305

Error: Failed to parse build specification:
- FirebaseError Unexpected key 'endpoints[pubSubDeletionRoutine].scheduleTrigger.attemptDeadlineSeconds'. You may need to install a newer version of the Firebase CLI.
```

## Notes

With `firebase-functions` v6.6.0

```
functions@ /Users/alejandromarco/Desktop/firebase-tools/issues/9600/functions
├── firebase-admin@13.6.0
├── firebase-functions-test@3.4.1
└── firebase-functions@6.6.0
```

and code

```js
import { scheduler } from "firebase-functions";

export const pubSubDeletionRoutine = scheduler.onSchedule(
  "every 10 minutes",
  async () => {}
);
```

deploys without issues

```
> deploy --only functions --project PROJECT_ID

=== Deploying to 'PROJECT_ID'...

i  deploying functions
i  functions: preparing codebase default for deployment
i  functions: ensuring required API cloudfunctions.googleapis.com is enabled...
i  functions: ensuring required API cloudbuild.googleapis.com is enabled...
i  artifactregistry: ensuring required API artifactregistry.googleapis.com is enabled...
⚠  functions: package.json indicates an outdated version of firebase-functions. Please upgrade using npm install --save firebase-functions@latest in your functions directory.
⚠  functions: Please note that there will be breaking changes when you upgrade.
i  functions: Loading and analyzing source code for codebase default to determine what to deploy
Serving at port 8555

i  extensions: ensuring required API firebaseextensions.googleapis.com is enabled...
i  functions: preparing functions directory for uploading...
i  functions: packaged /Users/alejandromarco/Desktop/firebase-tools/issues/9600/functions (68.41 KB) for uploading
i  functions: ensuring required API cloudscheduler.googleapis.com is enabled...
i  functions: ensuring required API run.googleapis.com is enabled...
i  functions: ensuring required API eventarc.googleapis.com is enabled...
i  functions: ensuring required API pubsub.googleapis.com is enabled...
i  functions: ensuring required API storage.googleapis.com is enabled...
i  functions: generating the service identity for pubsub.googleapis.com...
i  functions: generating the service identity for eventarc.googleapis.com...
✔  functions: functions source uploaded successfully
i  functions: creating Node.js 24 (2nd Gen) function pubSubDeletionRoutine(us-central1)...
✔  functions[pubSubDeletionRoutine(us-central1)] Successful create operation.

✔  Deploy complete!

Project Console: https://console.firebase.google.com/project/demo-project/overview
```
