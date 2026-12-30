import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonCard } from '@ionic/angular/ion-card';
import { IonCardHeader } from '@ionic/angular/ion-card-header';
import { IonCardTitle } from '@ionic/angular/ion-card-title';
import { IonCardSubtitle } from '@ionic/angular/ion-card-subtitle';
import { IonCardContent } from '@ionic/angular/ion-card-content';
import { IonText } from '@ionic/angular/ion-text';
import { IonImg } from '@ionic/angular/ion-img';
import { IonItem } from '@ionic/angular/ion-item';
import { IonInput } from '@ionic/angular/ion-input';
import { IonButton } from '@ionic/angular/ion-button';
import { TrianguloEscaleno } from '../../models/triangulo-escaleno';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonText,
    IonImg,
    IonItem,
    IonInput,
    IonButton,
  ],
})
export class TrianguloComponent {
  ladoA: number | null = null;
  ladoB: number | null = null;
  ladoC: number | null = null;
  perimetro: number | null = null;
  mostrarResultado = false;

  calcular(): void {
    const a = Number(this.ladoA);
    const b = Number(this.ladoB);
    const c = Number(this.ladoC);

    if (
      this.ladoA === null ||
      this.ladoB === null ||
      this.ladoC === null ||
      Number.isNaN(a) ||
      Number.isNaN(b) ||
      Number.isNaN(c) ||
      a <= 0 ||
      b <= 0 ||
      c <= 0
    ) {
      this.mostrarResultado = false;
      return;
    }

    const figura = new TrianguloEscaleno(a, b, c);
    this.perimetro = figura.calcularPerimetro();
    this.mostrarResultado = true;
  }
}