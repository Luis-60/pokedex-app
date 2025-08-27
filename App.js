import { NavigationContainer } from "@react-navigation/native";
import { DetailsScreen } from "./src/screens/DetailsScreen";
import { HomeScreen } from "./src/screens/HomeScreen";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator

export default function App() {
  return (
    <NavigationContainer>    
      <Stack.Navigator>
        <Stack.Screen name="Pokedex" component={HomeScreen}/>
        <Stack.Screen name="Details" component={DetailsScreen}/>
      </Stack.Navigator>
    </NavigationContainer>    
  );
}
