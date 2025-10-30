// import {createslice} from './'


// const userPostSlcie = createslice({

//      name : "userPost",
//      initialstate :{

//           posts : [],
//           status : "panding",
//           error : false,
//      },
     
//      reducers : {
//           fetchPostStart : (state)=>{
//                state.status =  "pending" ;
//           },
          
//           fetchPostsuccess : (state, action)=>{
//                state.status = "resolve";
//                state.posts =  action.payload ;
//                state.error  = false;

//           },
          
//           fetchPostFailre : (state)=>{
//                state.status = "reject";
//                state.status =true; ;

//           },

          
//      }
// } 


// )


// export const { fetchPostStart, fetchPostsuccess,   fetchPostreject }=userPostSlcie.actions;
// export default  userPostSlcie.reducers;