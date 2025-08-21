import {configureStore} from "@reduxjs/toolkit"
import UserSlice from "../slices/UserSlice"
import dashboardReducer from '../slices/DashboardSlice';
import userListReducer from '../slices/UserListSlice';
import assignedClientsReducer from '../slices/AssignedClientsSlice';
import workoutReducer from "../slices/WorkoutSlice"
import clientWorkoutReducer from '../slices/ClientWorkoutSlice'
import coachClientWorkoutReducer from "../slices/CoachClientWorkoutSlice"
import coachStatReducer from "../slices/CoachStatSlice"; 
import coachWorkoutListReducer from "../slices/WorkoutListSlice";
import ClientWorkoutStatusReducer from '../slices/ClientWorkoutStatusSlice'


const store=configureStore({

reducer:{
    user:UserSlice,
    dashboard: dashboardReducer,
    userList: userListReducer,
     assignedClients: assignedClientsReducer,
       workouts: workoutReducer,
       clientWorkouts: clientWorkoutReducer,
        coachClientWorkouts: coachClientWorkoutReducer,
         coachStat: coachStatReducer,
        coachWorkoutList: coachWorkoutListReducer,
 clientWorkoutStatus: ClientWorkoutStatusReducer,


}
})
export default store// import {configureStore} from "@reduxjs/toolkit"
// import UserSlice from "../components/UserSlice"
// const store=configureStore({
// reducer:{
//     user:UserSlice,
// }
// })
// export default store