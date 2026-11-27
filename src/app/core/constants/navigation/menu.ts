import { MenuItem } from "../types";

export const MENU: MenuItem[] = [
    {
        name: 'Dashboard',
        route: '/menu',
        icon: 'menu',

    },
    {
        name: 'Données médicales',
        route: '/medical-data',
        icon: 'medical-data',
        subMenu: [
            'Medication Classes',
            'Molecules',
            'Targets',
            'Pathologies'
        ]
    },
    {
        name: 'Moteur de détection',
        route: '/detection-engine',
        icon: 'detection-engine',
        subMenu: [
            'Rules',
            'Risk Effects',
            'Recommendations',
            'Conditions']
    },
    {
        name: 'Administration',
        route: '/administration',
        icon: 'administration',
        subMenu: [
            'Users',
            'Contacts']
    }
] 