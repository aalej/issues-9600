import { scheduler } from "firebase-functions";

export const pubSubDeletionRoutine = scheduler.onSchedule("every 10 minutes", async () => {

})