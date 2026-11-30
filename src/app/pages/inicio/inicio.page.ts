import { NgFor } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MenuController } from '@ionic/angular';

interface Componente {
  icon: string;
  name: string;
  redirectTo: string;
}

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: false,
})
export class InicioPage implements OnInit{
  Componentes: Componente[] = [
    {
      icon: 'american-football-outline',
      name: 'Action sheet',
      redirectTo: '/action-sheet'
    },
    {
      icon: 'alert-circle-outline',
      name: 'Alert',
      redirectTo: '/alert'
    },
    {
      icon: 'flash-outline',
      name: 'Form',
      redirectTo: '/input'
    }
  ];
  constructor(private menuCtrl: MenuController) {}

  ngOnInit() { 
  } 

  mostrarMenu(){
    this.menuCtrl.open('first');
  }

}