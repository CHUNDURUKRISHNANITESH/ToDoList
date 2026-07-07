 import { StyleSheet } from "react-native";

// const styles=StyleSheet.create({

//     container:{
//         marginTop:50
//     },
//     addButton:{
//         flexDirection:'row',
//         alignItems:'center',
//         borderWidth:1,
//         marginTop:20,
//         marginHorizontal:20,
//         paddingHorizontal:10,
//         height:50,
//         borderRadius:15,
//         backgroundColor:'yellow'
//     },
//     buttons:{
//         marginTop:10,
//         borderColor:'red',
//         height:40,
//         flexDirection:'row',
//         gap:30
//     },
//     horizontalLine:{
//         height:1,
//         backgroundColor:'black',
//         marginVertical:10,
//         width:350
//     },
//     changeButtons:{
//         marginTop:4,
//         flexDirection:'row',
//         gap:'25%',
//         height:40,
//         alignItems:'center',
//         justifyContent:'center'
//     }
// })

// export default styles


const styles = StyleSheet.create({
  list: { flex: 1 },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    borderBottomWidth: 1,
    borderColor: '#ccc',
  },
  itemText: { fontSize: 18 },
  actions: { flexDirection: 'row' },
  editButton: { marginRight: 10 },
  deleteButton: {},
  title:{
    fontSize:25,
    fontWeight:'bold',
    marginTop:10,
  },
  container: {
    marginTop: '8%',
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom:'17%'
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    marginTop:10,
    width: '100%',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 18,
    backgroundColor: 'white',
  },
  addButton: {
    backgroundColor: '#e91e63',
    marginLeft: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  updateButton: {
    backgroundColor: '#2196f3',
    marginLeft: 10,
    padding: 10,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    width: '100%',
    alignItems:'center'
  },
  itemText: {
    fontSize: 16,
    color: '#333',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
    padding:12,
  },
  editButton: {
    borderRadius: 6,
    marginRight: 8,
  },
  deleteButton: {
    paddingRight: 8,
    borderRadius: 6,
  },
  undoButton: {
    backgroundColor: '#ff9800',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginTop: 20,
  },
  list: {
    flex: 1,
    marginBottom:'22%'
  },
   card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    elevation: 2, // shadow for Android
    shadowColor: '#000', // shadow for iOS
    shadowOpacity: 0.1,
    shadowRadius: 4,
  }
});

export default styles