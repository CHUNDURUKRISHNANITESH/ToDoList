// import React, { useState } from 'react';
// import { View, Text, TextInput, TouchableOpacity } from 'react-native';
// import { Button } from 'react-native';
// import styles from './styles'
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
// //import { ScrollView } from 'react-native/types_generated/index';

// export default function App() {
//   const [data, setData] = useState('')
//   const [to_Do, setto_Do] = useState<string[]>([]);
//   const [oldArray, setOldArray] = useState<string[]>([]);
//   const [editIndex, setEditIndex] = useState<null | number>(null);
//   const [booleanButton,setBooleanButton]=useState<boolean>(true)
//   const [deletedItem, setDeletedItem] = useState<string | null>(null);
//   const [deletedIndex, setDeletedIndex] = useState<number | null>(null);
//   const [showUndo, setShowUndo] = useState<boolean>(false);

//   const addItem = () => {
//     setto_Do((prev) => [...prev, data])
//     console.log(data)
//     setData('')
//   }

//   const updateItem = () => {
//     const updatedData = to_Do.map((item, index) => {
//       if (index === editIndex) {
//         console.log(item)
//         return data;
//       }
//       console.log(item)
//       return item;
//     });
//     setto_Do(updatedData);
//     setData('');
//     setEditIndex(null);
//     setBooleanButton(true)
//   };

//   const deleteItem = (indexVal: number) => {
//     //setOldArray(to_Do)
//     const afterDeleted = to_Do.filter((item, index) => {
//       return index !== indexVal;
//     });
//     setto_Do(afterDeleted);
//     setDeletedItem(to_Do[indexVal]);
//     setDeletedIndex(indexVal);
//     setShowUndo(true);
//   };

//   // const undoItem = () => {

//   //   if(deletedItem !== null){

//   //     setto_Do((prev) => [...prev, deletedItem]);

//   //   }
//   //   //setto_Do(oldArray)
//   // }

//   const undoDelete = () => {
//     if(deletedItem !== null && deletedIndex !== null){
//       const updatedData = [...to_Do];
//       updatedData.splice(deletedIndex,0,deletedItem);
//       setto_Do(updatedData);
//     }
//     setShowUndo(false);
//   };

//   return (
//     <View style={{ marginTop: '8%', alignItems: 'center', width: '100%', height: '100%', backgroundColor:"pink" }}>
//       <View style={styles.addButton}>
//         <TextInput value={data} onChangeText={(e) => setData(e)} style={{ flex:1, textAlign:'center', textAlignVertical:'center', color:'green', fontSize:25 }}></TextInput>
//         {data === '' && (
//     <Text
//       style={{
//         position: 'absolute',
//         top: 0,
//         left: 0,
//         right: 0,
//         bottom: 0,
//         textAlign: 'center',
//         textAlignVertical: 'center',
//         color: '#888',
//       }}
//     >
//       Enter your toDo list
//     </Text>
//     )}
//         {booleanButton ?  <Button color="red" title='ADD' onPress={addItem} /> : <TouchableOpacity onPress={updateItem}> <MaterialIcons size={30} color='red' name="edit"/></TouchableOpacity>}  
//       </View>

//       {
//         to_Do.map((item, index) => (

//           <View key={index} style={{ marginTop: 35}}>

//             <View style={styles.changeButtons}>
//               <Text>{index + 1}.{item}</Text>

//               <Button color="grey" title="EDIT"
//                 onPress={() => {
//                   setData(item);
//                   setEditIndex(index);
//                   setBooleanButton(false)
//                 }}
//               />
//               <TouchableOpacity onPress={() => deleteItem(index)}>
//                 <MaterialIcons name="delete" size={30} color='red'/>
//               </TouchableOpacity>

//               {/* <Button title='UNDO' onPress={undoItem} /> */}
//             </View>
//           </View>
//         ))
//       }
//       { showUndo && <View style={{ marginTop:30, marginHorizontal:20, paddingLeft:'70%', height:50 }}>
//                   <Button color="orange" title="UNDO" onPress={undoDelete} />
//             </View>
//       }
//     </View >
//   );
// }


import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ListRenderItemInfo } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import styles from './styles'
import { Snackbar } from 'react-native-snackbar';
import { FlatList } from 'react-native';

export default function App() {
  const [data, setData] = useState('');
  const [to_Do, setto_Do] = useState<string[]>([]);
  const [editIndex, setEditIndex] = useState<null | number>(null);
  const [booleanButton, setBooleanButton] = useState<boolean>(true);
  const [deletedItem, setDeletedItem] = useState<string | null>(null);
  const [deletedIndex, setDeletedIndex] = useState<number | null>(null);
  const [showUndo, setShowUndo] = useState<boolean>(false);

  const addItem = () => {
    if (data.trim() === '') return;
    setto_Do(prev => [...prev, data]);
    setData('');
  };

  const updateItem = () => {
    const updatedData = to_Do.map((item, index) =>
      index === editIndex ? data : item
    );
    setto_Do(updatedData);
    setData('');
    setEditIndex(null);
    setBooleanButton(true);
  };

 // npx react-native log-android

  const deleteItem = (indexVal: number) => {
    const item = to_Do[indexVal];  
    const index = indexVal;
    setDeletedItem(item);
    setDeletedIndex(index);
    setto_Do(to_Do.filter((_, index) => index !== indexVal));
    setShowUndo(true);
    Snackbar.show({
      text: 'successfully deleted',
      duration: Snackbar.LENGTH_SHORT,
      action: {
        text: 'UNDO',
        textColor: 'green',
        onPress:()=>{
           setto_Do(prev => {
          const newList = [...prev];
          newList.splice(index, 0, item);
          return newList;
        });
        }
      },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ToDoList</Text>
      <View style={styles.inputRow}>
        <TextInput value={data} onChangeText={setData} style={styles.input} placeholder="Enter your toDo list here..." placeholderTextColor="#888"/>
        {booleanButton ? (
          <TouchableOpacity style={styles.addButton} onPress={addItem}>
            <Text style={styles.buttonText}>ADD</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.updateButton} onPress={updateItem}>
            <MaterialIcons size={24} color="white" name="edit" />
          </TouchableOpacity>
        )}
      </View>
       <FlatList data={to_Do} keyExtractor={(item, index) => index.toString()}
      showsVerticalScrollIndicator={false}
      showsHorizontalScrollIndicator={false}
      renderItem={({ item, index }: ListRenderItemInfo<string>) => (
        <View style={styles.itemRow}>
          <Text style={styles.itemText}>{index + 1}. {item}</Text>
          <View style={styles.actions}>
            <TouchableOpacity style={styles.editButton}
              onPress={() => {
                setData(item);
                setEditIndex(index);
                setBooleanButton(false);
              }}>
              <MaterialIcons name="edit" size={22} color="grey" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.deleteButton} onPress={() => deleteItem(index)}>
              <MaterialIcons name="delete" size={22} color="red" />
            </TouchableOpacity>
          </View>
        </View>
      )}/>


      {/* <ScrollView style={styles.list}>
         showsVerticalScrollIndicator={false}
      showsHorizontalScrollIndicator={false}
        {to_Do.map((item, index) => (
          <View key={index} style={styles.itemRow}>
            <Text style={styles.itemText}>{index + 1}. {item}</Text>
            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.editButton}
                onPress={() => {
                  setData(item);
                  setEditIndex(index);
                  setBooleanButton(false);
                }}
              >
                <MaterialIcons name="edit" size={22} color="grey" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.deleteButton} onPress={() => deleteItem(index)}>
                <MaterialIcons name="delete" size={22} color="red" />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView> */}

      {/* {showUndo && (
        <TouchableOpacity  style={styles.undoButton} onPress={undoDelete}>
          <Text style={styles.buttonText}>UNDO</Text>
        </TouchableOpacity>
      )} */}
    </View>
  );
}

