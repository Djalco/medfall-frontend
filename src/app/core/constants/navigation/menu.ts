import { MenuItem } from "../types";
import { ROUTES } from "./routes";

export const MENU: MenuItem[] = [
    {
        name: 'Dashboard',
        route: ROUTES.DASHBOARD,
        icon: 'layout-dashboard',

    },
    {
        name: 'Données médicales',
        route: ROUTES.MEDICAL_DATA.BASE,
        icon: 'database',
        subMenu: [
            {
                name: 'Medication Classes',
                route: ROUTES.MEDICAL_DATA.MEDICATION_CLASSES,
                icon: 'layers'
            },
            {
                name: 'Molecules',
                route: ROUTES.MEDICAL_DATA.MOLECULES,
                icon: 'pill'
            },
            {
                name: 'Targets',
                route: ROUTES.MEDICAL_DATA.TARGETS,
                icon: 'target'
            },
            {
                name: 'Pathologies',
                route: ROUTES.MEDICAL_DATA.PATHOLOGIES,
                icon: 'heart-pulse'
            }
        ]
    },
    {
        name: 'Moteur de détection',
        route: ROUTES.DETECTION_ENGINE.BASE,
        icon: 'shield-check',
        subMenu: [
            {
                name: 'Rules',
                route: ROUTES.DETECTION_ENGINE.RULES,
                icon: 'list-check'
            },
            {
                name: 'Risk Effects',
                route: ROUTES.DETECTION_ENGINE.RISK_EFFECTS,
                icon: 'triangle-alert'
            },
            {
                name: 'Recommendations',
                route: ROUTES.DETECTION_ENGINE.RECOMMENDATIONS,
                icon: 'lightbulb'
            },
            {
                name: 'Conditions',
                route: ROUTES.DETECTION_ENGINE.CONDITIONS,
                icon: 'sliders-horizontal'
            }
        ]
    },
    {
        name: 'Administration',
        route: ROUTES.ADMINISTRATION.BASE,
        icon: 'users',
        subMenu: [
            {
                name: 'Users',
                route: ROUTES.ADMINISTRATION.USERS,
                icon: 'users'
            },
            {
                name: 'Contacts',
                route: ROUTES.ADMINISTRATION.CONTACTS,
                icon: 'contact'
            }
        ]
    }
] 