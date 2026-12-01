import { MenuItem } from "../types";
import { ROUTES } from "./routes";

export const MENU: MenuItem[] = [
    {
        name: 'Dashboard',
        route: ROUTES.DASHBOARD,
        icon: 'menu',

    },
    {
        name: 'Données médicales',
        route: ROUTES.MEDICAL_DATA.BASE,
        icon: 'medical-data',
        subMenu: [
            {
                name: 'Medication Classes',
                route: ROUTES.MEDICAL_DATA.MEDICATION_CLASSES,
                icon: 'medication-classes'
            },
            {
                name: 'Molecules',
                route: ROUTES.MEDICAL_DATA.MOLECULES,
                icon: 'molecules'
            },
            {
                name: 'Targets',
                route: ROUTES.MEDICAL_DATA.TARGETS,
                icon: 'targets'
            },
            {
                name: 'Pathologies',
                route: ROUTES.MEDICAL_DATA.PATHOLOGIES,
                icon: 'pathologies'
            }
        ]
    },
    {
        name: 'Moteur de détection',
        route: ROUTES.DETECTION_ENGINE.BASE,
        icon: 'detection-engine',
        subMenu: [
            {
                name: 'Rules',
                route: ROUTES.DETECTION_ENGINE.RULES,
                icon: 'rules'
            },
            {
                name: 'Risk Effects',
                route: ROUTES.DETECTION_ENGINE.RISK_EFFECTS,
                icon: 'risk-effects'
            },
            {
                name: 'Recommendations',
                route: ROUTES.DETECTION_ENGINE.RECOMMENDATIONS,
                icon: 'recommendations'
            },
            {
                name: 'Conditions',
                route: ROUTES.DETECTION_ENGINE.CONDITIONS,
                icon: 'conditions'
            }
        ]
    },
    {
        name: 'Administration',
        route: ROUTES.ADMINISTRATION.BASE,
        icon: 'administration',
        subMenu: [
            {
                name: 'Users',
                route: ROUTES.ADMINISTRATION.USERS,
                icon: 'users'
            },
            {
                name: 'Contacts',
                route: ROUTES.ADMINISTRATION.CONTACTS,
                icon: 'contacts'
            }
        ]
    }
] 