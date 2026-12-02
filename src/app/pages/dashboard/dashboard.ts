import { Component } from '@angular/core';
import { Card } from '../../core/constants/types';
import { ROUTES } from '../../core/constants/navigation/routes';
import { RouterLink } from '@angular/router';
import { LucideDynamicIcon } from '@lucide/angular'; 


@Component({
  imports: [RouterLink, LucideDynamicIcon],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  cards: Card[] = [
    {
      title: 'Molecules',
      value: 128,
      description: 'Molécules enregistrées',
      route: ROUTES.MEDICAL_DATA.MOLECULES,
      icon: 'pill'
    },
    {
      title: 'Medication Classes',
      value: 56,
      description: 'Classes de médicaments enregistrées',
      route: ROUTES.MEDICAL_DATA.MEDICATION_CLASSES,
      icon: 'layers'
    },
    {
      title: 'Detection Rules',
      value: 24,
      description: 'Règles de détection enregistrées',
      route: ROUTES.DETECTION_ENGINE.RULES,
      icon: 'shield-check'
    },
    {
      title: 'Users',
      value: 128,
      description: 'Utilisateurs enregistrés',
      route: ROUTES.ADMINISTRATION.USERS,
      icon: 'users'
    }

  ];

}
