import { SafeAreaProvider } from 'react-native-safe-area-context';
import {createNativeStackNavigator} from "@react-navigation/native-stack"
import { NavigationContainer } from '@react-navigation/native';

import LoginScreen from './src/screens/login.jsx';
import CadastroScreen from './src/screens/CadastroUsuario.jsx';
import ResetSenhaScreen from './src/screens/resetarSenha.jsx';
import HomeScreen from './src/screens/home.jsx';
import CadastroProduto from './src/screens/CadastroProdutos.jsx';
import Perfil from './src/screens/Perfil.jsx';
import carrinho from './src/screens/Carrinho.jsx'; 
import Chocolates from './src/screens/Chocolates.jsx';
import Pirulitos from './src/screens/Pirulitos.jsx';
import Gomas from './src/screens/Gomas.jsx';
import Balas from './src/screens/Balas.jsx';

function App() {

  const Stack = createNativeStackNavigator();

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName='Login'>
          <Stack.Screen name="Login" component={LoginScreen} options={{headerShown: false}} />
          <Stack.Screen name="Cadastro" component={CadastroScreen} options={{headerShown: false}} />
          <Stack.Screen name="ResetarSenha" component={ResetSenhaScreen} options={{headerShown: false}} />
          <Stack.Screen name="Home" component={HomeScreen} options={{headerShown: false}} />
          <Stack.Screen name="CadastroP" component={CadastroProduto} options={{headerShown: false}} />
          <Stack.Screen name="SessaoChocolates" component={Chocolates} options={{headerShown: false}} />
          <Stack.Screen name="SessaoPirulitos" component={Pirulitos} options={{headerShown: false}} />
          <Stack.Screen name="SessaoGomas" component={Gomas} options={{headerShown: false}} />
          <Stack.Screen name="SessaoBalas" component={Balas} options={{headerShown: false}} />
          <Stack.Screen name="Perfil" component={Perfil} options={{headerShown: false}} />
          <Stack.Screen name="Carrinho" component={carrinho} options={{headerShown: false}} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
  
}

export default App;

