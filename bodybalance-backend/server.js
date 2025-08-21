import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import configDB from './config/database.js'
import { checkSchema } from 'express-validator'
import { userRegisterValidation,userLoginValidation} from './app/validators/user-validator.js'
import userController from './app/controllers/user-controller.js'
import userAuthenticate from './app/middlewares/userAuthenticate.js'
import userAuthorization from './app/middlewares/userAuthorization.js'
import IdValidation from './app/validators/id-validator.js'
import workoutController from './app/controllers/workout-controller.js'
import workoutValidation from './app/validators/workout-validator.js'
import User from './app/models/user-model.js'

import clientUpdateValidation from './app/validators/clientUpdate-validator.js'
import clientUpdateController from "./app/controllers/clientUpdate-controller.js"
const app=express()
dotenv.config()
configDB()
app.use(cors());
app.use(express.json())
const port =process.env.PORT


app.get('/user/check-first', async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    res.json({ isFirstUser: totalUsers === 0 });
  } catch (err) {
    console.error("Error checking first user:", err);
    res.status(500).json({ error: "Server error" });
  }
})
//register,login
app.post('/user/register',checkSchema(userRegisterValidation),userController.Register)
app.post('/user/login',checkSchema(userLoginValidation),userController.Login)
app.get('/user/account',userAuthenticate,userAuthorization(['admin']),userController.Account)
app.put(
  "/user/update-profile",
  userAuthenticate,
  userAuthorization(["admin"]), //admin access
  userController.updateProfile
);

app.get('/single',userAuthenticate,userAuthorization(['admin','coach','client']),userController.singleAccount)//try to get single account
//coach-approve
app.get('/user/pending-coaches', userAuthenticate,userAuthorization(['admin']),userController.getPendingCoaches);
app.delete('/users/:id/rejectCoach', userAuthenticate, userAuthorization(['admin']), userController.rejectCoach);
app.patch('/users/:id/approveCoach', userAuthenticate, userAuthorization(['admin']), userController.approveCoach);

//client-approve
app.get('/user/pending-clients', userAuthenticate,userAuthorization(['coach']),userController.getPendingClients);
app.get('/admin/unassigned-clients', userAuthenticate, userAuthorization(['admin']), userController.getUnassignedClients);
app.get('/user/approved-coaches', userAuthenticate, userAuthorization(['admin']), userController.getApprovedCoaches);

app.post('/admin/assign-coach', userAuthenticate, userAuthorization(['admin']), userController.assignCoachToClient);
app.patch('/users/:id/approveClient', userAuthenticate, userAuthorization(['coach']), userController.approveClient);
app.delete('/users/:id/rejectClient', userAuthenticate, userAuthorization(['coach']), userController.rejectClient);
app.get(
  '/admin/dashboard-stats',
  userAuthenticate,
  userAuthorization(['admin']),
  userController.getDashboardStats
);
app.get('/admin/all-users', userAuthenticate, userAuthorization(['admin']), userController.getAllUsers);
app.get(
  "/coach/assigned-clients",
  userAuthenticate,
  userAuthorization(["coach"]),
  userController.getAssignedClients
);
app.get(
  "/coach/stats",
  userAuthenticate,
  userAuthorization(["coach"]),
  userController.getCoachStats
);

app.post('/user/workout',userAuthenticate,userAuthorization(['coach']),checkSchema(workoutValidation),workoutController.create)
app.get('/coach/workouts',userAuthenticate,userAuthorization(['coach']),workoutController.getWorkoutsForCoach)
app.get('/client/workouts',userAuthenticate,userAuthorization(['client']),workoutController.getWorkoutsForClient)
app.get('/workout/:id',userAuthenticate,userAuthorization(['coach', 'admin']),checkSchema(IdValidation),workoutController.getWorkoutById)
app.delete('/workouts/:id',userAuthenticate,userAuthorization(['coach', 'admin']),checkSchema(IdValidation),workoutController.deleteWorkout)
app.get(
  '/coach/client/:clientId/workouts',
  userAuthenticate,
  userAuthorization(['coach']),
  workoutController.getWorkoutsForSpecificClient
);
app.get(
  'coach/total-workouts',
  userAuthenticate,
  userAuthorization(['coach']),
  workoutController.getTotalWorkoutsForCoach
);

app.put(
  "/client/update-workout-status",
  userAuthenticate,
  userAuthorization(["client"]),
checkSchema(clientUpdateValidation),
  clientUpdateController.createOrUpdate
);

app.listen(port,()=>{
    console.log('app is running on port',port)
})