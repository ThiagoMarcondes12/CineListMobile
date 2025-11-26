import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import firebase from '@react-native-firebase/app';

// Se o Firebase já foi inicializado, não o inicialize novamente
if (!firebase.apps.length) {
  // A configuração do Firebase para React Native é feita automaticamente
  // através dos arquivos google-services.json (Android) e GoogleService-Info.plist (iOS).
  // Não é necessário chamar firebase.initializeApp() aqui, a menos que você
  // precise de uma configuração secundária ou específica.
  // No entanto, para fins de tipagem e para garantir que o módulo 'firebase'
  // seja carregado, podemos fazer uma verificação simples.
}

export const firebaseAuth = auth();
export const firebaseFirestore = firestore();

export default firebase;