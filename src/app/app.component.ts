import { Component } from '@angular/core';
import { IonApp, IonCardContent, IonContent, IonHeader, IonIcon, IonItem, IonLabel, IonList, IonListHeader, IonMenu, IonMenuToggle, IonRouterOutlet, IonSplitPane, IonTitle, IonToggle, IonToolbar } from '@ionic/angular/standalone';
import { addIcons} from'ionicons';
import { mailOutline, sendOutline, trashOutline } from 'ionicons/icons';
import { RouterLink, RouterLinkActive } from '@angular/router';



@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [RouterLink, RouterLinkActive, IonApp, IonRouterOutlet, IonSplitPane, IonMenu, IonHeader, IonToolbar, IonTitle, IonCardContent, IonList, IonListHeader, IonMenuToggle, IonItem, IonIcon, IonLabel, IonContent, IonToggle],
})
export class AppComponent {
  constructor() {
    
    addIcons({ mailOutline, sendOutline, trashOutline });


  }
}
