// familie://join/KODE når man allerede er med i en familie: gå bare til forsiden
import { Redirect } from 'expo-router';
export default function JoinRedirect() { return <Redirect href="/" />; }
