import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';
import { provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { registerLocaleData } from '@angular/common';
import localeEsCl from '@angular/common/locales/es-CL';
registerLocaleData(localeEsCl, 'es-CL');
//  Firebase
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';
import { getMessaging, provideMessaging } from '@angular/fire/messaging';
import { getStorage, provideStorage } from '@angular/fire/storage';
import { LOCALE_ID } from '@angular/core';

//  Íconos de Ionicons
import { addIcons } from 'ionicons';
import {
  alertCircleOutline,
  homeOutline,
  personCircleOutline,
  addCircleOutline,
  pawOutline,
  imagesOutline,
  createOutline,
  trashOutline,
  addOutline,
  imageOutline,
  qrCodeOutline, 
  cloudUploadOutline,
  closeCircleOutline,
  checkboxOutline,
  checkmarkDoneOutline,
  eyeOutline,
  heartOutline,
  eyedropOutline,
  medicalOutline,
  clipboardOutline,
  mapOutline
} from 'ionicons/icons';

//  Registrar íconos globales
addIcons({
  alertCircleOutline,
  homeOutline,
  personCircleOutline,
  addCircleOutline,
  pawOutline,
  imagesOutline,
  createOutline,
  trashOutline,
  addOutline,
  imageOutline,
  qrCodeOutline,
  cloudUploadOutline,
  closeCircleOutline,
  checkboxOutline,
  checkmarkDoneOutline,
  eyeOutline,
  heartOutline,
  eyedropOutline, medicalOutline,
  clipboardOutline,
  mapOutline
});

//  Configuración de Firebase (tu proyecto Ashbis)
const firebaseConfig = {
  apiKey: 'AIzaSyAhVl-d7fikWwNB4gNPLV6ZcO6mg-CSoEg',
  authDomain: 'ashbis-ae5b2.firebaseapp.com',
  projectId: 'ashbis-ae5b2',
  storageBucket: 'ashbis-ae5b2.firebasestorage.app',
  messagingSenderId: '691736988474',
  appId: '1:691736988474:web:8fb6e043aa8e0b0c779e03',
  measurementId: 'G-8P1SNJ4TL3'
};

//  Inicialización principal de la app
bootstrapApplication(AppComponent, {
  providers: [
    // Ionic & rutas
    { provide: LOCALE_ID, useValue: 'es-CL' },
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules)),

    // Firebase Services
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore()),
    provideMessaging(() => getMessaging()),
    provideStorage(() => getStorage()) //  Añadido correctamente
  ],
});