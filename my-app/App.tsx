import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button, Image, ScrollView, ViewStyle, TouchableOpacity} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useRef, useEffect, useState} from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import ModalDropdown from 'react-native-modal-dropdown';


const Stack = createNativeStackNavigator();




function WelcomeScreen({ navigation }: { navigation: any }) {
  const [Name, setName] = useState('');
  const [Surname, setSurname] = useState('');
  const [PhoneNumber, setPhoneNumber] = useState('');
  const [Error, setError] = useState('');

  

  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
      <StatusBar style="light"  />

      <Text style={styles.welcomeText}>Welcome to the Menu App </Text>
      <Text style={styles.welcomeSubtitle} >
        Sign In:
      </Text>

      <View style={styles.imageCircle}>
        <Image
          source={require('./images/chef.png')}
          style={styles.chefImage}
        />  
      </View>

      <Text style={styles.description}>
        Enter your details below to continue.
      </Text>

      
        {Error ? (
          <View style={styles.errorBox} >
            <Text style={styles.errorText}>{Error}</Text>

          </View>
        ) : null} 
        
        
      <View style={styles.inputWrapper}>
      <Text style={styles.inputLabel}>
        First Name: </Text>
      <TextInput style={styles.modernInput} 
      placeholder="Enter your first name " 
      placeholderTextColor="black"
      value={Name}
      onChangeText={newText => setName(newText)} />
      </View>


      <View style={styles.inputWrapper}>
      <Text style={styles.inputLabel}>
        Surname:  </Text>
      <TextInput style={styles.modernInput} 
      placeholder="Enter Your Surname"
      placeholderTextColor="black"
      value={Surname}
      onChangeText={newText => setSurname(newText)}/>
      </View>


      <View style={styles.inputWrapper}>
      <Text style={styles.inputLabel}>
        Phone Number: </Text> 
      <TextInput style={styles.modernInput} 
      placeholder="Enter your Phone Number"
      placeholderTextColor="black"
      value={PhoneNumber}
      onChangeText={newText => setPhoneNumber(newText)}/>
      </View> 

      <TouchableOpacity
       style={styles.primaryButton}
       activeOpacity={0.8}
       onPress={() =>{
        
        if ((isEmpty(Name)==false) && (isEmpty(Surname)==false ) && (isEmpty(PhoneNumber)==false)){
        navigation.navigate('Main Screen',{
          Namesend: Name,
          Surnamesend: Surname,
          PhoneNumbersend: PhoneNumber,


      });
        console.log("Name: " + Name + "Suranme: " + Surname + "Phone Number: " + PhoneNumber)
         
        
        
      setError("")
      }
       else{
        setError("Please add all the fields")
      }
      }}
      >
        <Text style={styles.primaryButtonText}>
          Enter
        </Text>
      </TouchableOpacity>

      
      

     </ScrollView>
    </SafeAreaView>

    
  );
};

function isEmpty(value : string){
    return(
      (value == null) ||

      (value.hasOwnProperty('length')&& value.length === 0) ||

      (value.constructor === Object && Object.keys(value).length === 0)

    );
  };

  export default function App() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  return (
    <NavigationContainer>
      <Stack.Navigator>

        <Stack.Screen
        name="Welcome"
        component={WelcomeScreen}
        options={{
          title: 'Welcome',
          headerStyle: {
            backgroundColor: '#639CC5',
          },
        
        }}
        />

        <Stack.Screen
         name="Main Screen"
         options={{
          title: 'Back to Sign In',
          headerStyle: {
            backgroundColor: '#639CC5',
          },
        }}
        >
          {(props) => (
            <MainScreen
              {...props}
              menuItems={menuItems}
              setMenuItems={setMenuItems}

              
            />
          )}
        </Stack.Screen>

        <Stack.Screen 
        name="ListItems"
        options={{
          title: 'Back to Menu Items',
          headerStyle: {
            backgroundColor: '#639CC5',
          },
        }}
        >
          {(props) => (
            <ListItems
              {...props}
              setMenuItems={setMenuItems}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>

    );
   };

type MenuItem = {
  DishName: string;
  DishPrice: string;
  Course: string;
  DishDescription: string;

 };

function MainScreen({
  navigation,
  menuItems,
  setMenuItems,
}: {
  navigation: any;
  menuItems: MenuItem[];
  setMenuItems: React.Dispatch<React.SetStateAction<MenuItem[]>>;
}) {
  const [searchMenuItem, setSearchMenuItem] = useState('');
  const [searchCourse, setSearchCourse] = useState('');
  const filteredMenuItems = menuItems.filter((item) =>
    item.DishName.toLowerCase().includes(searchMenuItem.toLowerCase()) &&
    item.Course.toLowerCase().includes(searchCourse.toLowerCase())

  );


  const removeMenuItem = (index: number) => {
    setMenuItems((currentItems) =>
      currentItems.filter((_, itemIndex) => itemIndex !== index)
    );
  };

  const totalMenuPrice = menuItems.reduce((total, item) => total + parseFloat(item.DishPrice), 0);
  const averageMenuPrice = menuItems.length > 0 ? (totalMenuPrice / menuItems.length) : 0;

 

  
 
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>

         <TextInput
          style={styles.searchInput}
          placeholder="Search"
          placeholderTextColor="black"
          value={searchMenuItem}
          onChangeText={setSearchMenuItem}
        />

        <TextInput
          style={styles.courseFilter}
          placeholder="Course"
          placeholderTextColor="black"
          value={searchCourse}
          onChangeText={setSearchCourse}
        />

        <View style={styles.headerRow}>
           <View>
          <Text style={styles.headerTitle}>Menu Items</Text>
          <Text style={styles.headerSubtitle}>Dishes you have added</Text>
        </View>
        <View style={styles.badgeContainer}>
    <Text style={styles.badgeText}>{menuItems.length}</Text>
  </View>
</View>


        <StatusBar style="light" />

        <View style={styles.sumCard}>
          <Text style={styles.cardName}>Total Price: R {totalMenuPrice.toFixed(2)}</Text>
          <Text style={styles.cardCourse}>Average Price: R {averageMenuPrice.toFixed(2)}</Text>
        </View>

      
        <Text style={styles.courseTotal}>Starters: {menuItems.filter(item => item.Course.toLowerCase() === 'starter').length}</Text>
        <Text style={styles.courseTotal}>Mains: {menuItems.filter(item => item.Course.toLowerCase() === 'main').length}</Text>
        <Text style={styles.courseTotal}>Desserts: {menuItems.filter(item => item.Course.toLowerCase() === 'dessert').length}</Text>

       

        <TouchableOpacity onPress={() => navigation.navigate('ListItems')}>
          <Text style={styles.menuButton}>Add New Menu items</Text>
        </TouchableOpacity>

        {filteredMenuItems.length === 0 ? (
          <Text style={styles.sectionTitle}> No menu items yet.</Text>
        ) : (
          filteredMenuItems.map((item, index) => (
            <View key={`${item.DishName}-${index}`} style={styles.menuCard}>
              <Text style={styles.cardName}>{item.DishName}</Text>
              <Text style={styles.cardCourse}>{item.Course}</Text>
              <Text style={styles.cardPrice}>R {item.DishPrice}</Text>
              <Text style={styles.cardDescription}>{item.DishDescription}</Text>

              <TouchableOpacity
                onPress={() => removeMenuItem(index)}
                style={styles.deleteButton}
              >
                  
                <Text style={styles.deleteButtonText}>Remove</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => navigation.navigate('ListItems',
                  {itemsEdit: item, editIndex: index, 

                  
                  }
                )}
                style={styles.editButton}
              >
                <Text style={styles.editButtonText}>Edit</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
 
      
    

function ListItems({

  navigation,
  route,
  setMenuItems,

  }: {
  navigation: any;
  route: any;
  setMenuItems: React.Dispatch<React.SetStateAction<MenuItem[]>>;
}) {

  const itemsEdit = route?.params?.itemToEdit;
  const editIndex = route?.params?.editIndex;

  const [DishName, setDishName] = useState(itemsEdit ? itemsEdit.DishName : '');
  const [DishPrice, setDishPrice] = useState(itemsEdit ? itemsEdit.DishPrice : '');
  const [Course, setCourse] = useState(itemsEdit ? itemsEdit.Course : '');
  const [DishDescription, setDishDescription] = useState(itemsEdit ? itemsEdit.DishDescription : '');
  

  const saveDish = () => {
    if (!DishName.trim() || !DishPrice.trim() || !Course.trim() || !DishDescription.trim()) {
      alert('Please add all the fields');
      return;
      }

      if (editIndex !== undefined && editIndex !== null) {
      setMenuItems((currentItems) =>
        currentItems.map((item, index) =>
          index === editIndex
            ? { DishName, DishPrice, Course, DishDescription }
            : item
        )
      );
    } else {
      setMenuItems((currentItems) => [
        ...currentItems,
        { DishName, DishPrice, Course, DishDescription },
      ]);
    }

    navigation.navigate('Main Screen');
  };

  

  return (
    <View style={styles.appContainer}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.itemsScroll}>
          <Text style={styles.inputLabel}>
            Dish Name:</Text>
          <TextInput
            style={styles.itemsInput}
            onChangeText={setDishName}
            value={DishName}
            placeholder="Enter the dish name"
          />

          <Text style={styles.inputLabel}>
            Price:</Text>
          <TextInput
            style={styles.itemsInput}
            onChangeText={setDishPrice}
            value={DishPrice}
            placeholder="Enter the price of the dish"
          />

          <Text style={styles.inputLabel}>
            Course:</Text>
          <ModalDropdown
            style={styles.dropdownButton}
            textStyle={styles.dropdownButtonText}
            dropdownStyle={styles.dropdownList}
            dropdownTextStyle={styles.dropdownListText}
            defaultValue={Course || 'Select Course'}
            options={['Starter', 'Main', 'Dessert']}
            onSelect={(index, value) => setCourse(String(value))}
          />

          <Text style={styles.inputLabel}>
            Description:</Text>
          <TextInput
            style={styles.itemsInput}
            onChangeText={setDishDescription}
            value={DishDescription}
            placeholder="Enter the description of the dish"
          />

 
          <TouchableOpacity 
          style={styles.primaryButton}
          activeOpacity={0.8}
          onPress={saveDish} 
          
          >
            <Text style={styles.primaryButtonText}>Save Dish</Text>
          </TouchableOpacity>

        </ScrollView>
      </SafeAreaView>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: '#03203D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    width: '100%',
    padding: 20,
    color:'black',   
    textAlign: 'center',   
    alignItems: 'center',
    justifyContent: 'center',


  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'black',
    justifyContent: 'flex-start',
    backgroundColor: '#639CC5',
  

  },

  primaryButtonText: {
    backgroundColor: '#EB2F33',
    minHeight: 52,
    borderRadius: 12,
    width:'80%',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    elevation: 3, 
    textAlign:'center',
    color: 'white',
    fontSize: 20,
    fontWeight: '700'
    
  },

  primaryButton:{
    backgroundColor: '#EB2F33',
    minHeight: 52,
    borderRadius: 12,
    width:'50%',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    elevation: 3, 
    textAlign:'center',
    color: 'white',
    fontSize: 20,
    fontWeight: '700'
  

  },

  menuButton:{
    backgroundColor: '#EB2F33',
    minHeight: 52,
    borderRadius: 12,
    width:'80%',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    elevation: 3, 
    textAlign:'center',
    color: 'white',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 20,
  },


inputContainer:{
  flex: 1,
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems:'center',
  marginBottom: 20, 
  borderBottomWidth: 24, 
  borderBottomColor:'white',
},

inputLabel:{
  fontSize: 15,
  fontWeight:'700',
  color:'white',
  marginBottom: 8, 
},

deleteButton:{
  backgroundColor: '#FF4444',
  padding: 5,
  borderRadius: 5,
}, 

deleteButtonText:{
  color: 'white',
  fontWeight:'bold',
},

appContainer:{
  backgroundColor: '#03203D',
  flex: 1,
  padding: 50,
  paddingHorizontal: 16,

},

safeArea:{
  flex:1,
  backgroundColor: '#03203D',

},

itemsScroll:{
  paddingBottom: 20,

},

itemsInput:{
  height: 52,
  borderWidth: 2,
  borderRadius: 12,
  paddingHorizontal: 15,
  fontSize: 15,
  color: 'black',
  backgroundColor: '#639CC5',
  marginBottom: 10,

},

sectionTitle:{
  fontSize: 20,
  fontWeight: '800',
  color: 'black',
},

searchInput:{
  height: 52,
  width: '100%',
  borderWidth: 2,
  borderRadius: 12,
  paddingHorizontal: 15,
  fontSize: 15,
  color: 'black',
  backgroundColor: '#639CC5',
  marginBottom: 10,
  marginTop: 10,

},

courseFilter:{
  height: 52,
  width: '100%',
  borderWidth: 2,
  borderRadius: 12,
  paddingHorizontal: 15,
  fontSize: 15,
  color: 'black',
  backgroundColor: '#639CC5',
  marginBottom: 10,

},
cardName:{
  fontSize: 24,
  fontWeight: 'bold',
  color: 'black',
    
},

cardCourse:{
  fontSize: 20,
  fontWeight: '600',
  color: 'black',

},

courseTotal:{
  fontSize: 20,
  fontWeight: '600',
  color: 'white',
  marginBottom: 5,

},

cardPrice:{
  fontSize: 20,
  fontWeight: '600',
  color: 'black',
  
},

cardDescription:{
  fontSize: 20,
  fontWeight: '600',
  color: 'black',

},

listContainer:{
  flex: 1,
  padding: 50,
  paddingHorizontal: 16,

},

sectionHeader:{
  width: '100%',
  padding: 20,
  color:'black',      
  alignItems: 'center',
  justifyContent: 'center',

},

menuCard:{
  backgroundColor: '#639CC5',
  borderRadius: 12,
  borderWidth: 2,
  borderColor: 'black',
  padding: 18,
  marginTop: 18,
  alignItems: 'center',
  elevation: 4,

  shadowColor: '#000',
  shadowOffset:{
    width: 0,
    height: 3,

  },
  shadowOpacity: 0.1,
  shadowRadius: 5,

},

cardHeader:{
  alignItems: 'center',
  flexDirection: 'row',
  marginBottom: 10,
  justifyContent: 'space-between',

},

welcomeText: {
  paddingTop: 40,
  color:'red',
  fontWeight:'bold',
  fontSize: 28,
  textAlign:'center',

},

welcomeSubtitle:{
  marginTop: 4,
  fontSize: 18,
  fontWeight: '600',
  color: '#639CC5',
},


description:{
  marginTop: 10,
  fontSize: 16,
  lineHeight: 21,
  textAlign: 'center',
  color: '#639CC5',
  maxWidth: 310,
  
},

red:{
  color:'red',
  fontWeight: 'bold',
  fontSize: 26, 
  textAlign: 'center'
},

errorBox:{
  backgroundColor:'#FEE2E2',
  borderWidth: 1, 
  borderColor :'#FECACA',
  borderRadius: 10, 
  padding: 12, 
  marginBottom: 16,

  
},

errorText:{
  color:'#DC2626',
  fontSize: 14, 
  fontWeight: '600',
},

inputWrapper:{
  marginBottom: 18,
},

modernInput:{
  height: 40,
  borderWidth: 2, 
  borderColor: 'black',
  borderRadius: 12,
  paddingHorizontal: 15, 
  fontSize: 15, 
  color: 'black',
  backgroundColor: '#639CC5',
},

editButton: {
  backgroundColor: '#03203D',
  padding: 5,
  borderRadius: 5,
  marginTop: 8,
  width: '30%',
},

editButtonText: {
  color: 'white',
  fontWeight: 'bold',
  textAlign: 'center',
},

headerRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: '100%',
  marginBottom: 20,
  paddingHorizontal: 15,
},
headerTitle: {
  fontSize: 24,
  fontWeight: 'bold',
  color: '#EB2F33',
},
headerSubtitle: {
  fontSize: 14,
  color: '#639CC5',
  marginTop: 2,
},
badgeContainer: {
  width: 44,
  height: 44,
  borderRadius: 22,
  backgroundColor: '#639CC5', 
  justifyContent: 'center',
  alignItems: 'center',
},
badgeText: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#03203D', 
},

sumCard: {
    width: '100%',
    height: 100,
    borderRadius: 20,
    backgroundColor: '#639CC5', 
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'black',
    marginBottom: 15,

},   

imageCircle:{
  width: 200, 
  height: 200,
  borderRadius: 100, 
  backgroundColor:'#639CC5',
  justifyContent: 'center',
  alignSelf: 'center',
  elevation: 6,
  shadowColor: '#000',
  alignItems: 'center',
  overflow: 'hidden',
  shadowOffset: {
    width: 0,
    height: 3,

  },
  shadowOpacity: 0.15,
  shadowRadius: 5,
},

chefImage:{
  width: 200,
  height: 160,
  resizeMode: 'cover',

},

dropdownButton: {
  height: 52,
  borderWidth: 2,
  borderRadius: 12,
  paddingHorizontal: 15,
  fontSize: 15,
  color: 'black',
  backgroundColor: '#639CC5',
  marginBottom: 10,
},

dropdownButtonText:{
  fontSize: 15,
  color: 'black',
},

dropdownList:{
  width: '80%',
  backgroundColor: '#639CC5',
  borderWidth: 2,
  borderRadius: 12,
},

dropdownListText:{
  fontSize: 15,
  color: 'black',
  padding: 10,
  backgroundColor: '#639CC5',
},






});






