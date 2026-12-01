import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { MedicationClasses } from './pages/medical-data/medication-classes/medication-classes';
import { Molecules } from './pages/medical-data/molecules/molecules';
import { Targets } from './pages/medical-data/targets/targets';
import { Pathologies } from './pages/medical-data/pathologies/pathologies';
import { Rules } from './pages/detection-engine/rules/rules';
import { RiskEffects } from './pages/detection-engine/risk-effects/risk-effects';
import { Recommendations } from './pages/detection-engine/recommendations/recommendations';
import { Conditions } from './pages/detection-engine/conditions/conditions';
import { Contacts } from './pages/administration/contacts/contacts';
import { Users } from './pages/administration/users/users';
import { ROUTES } from './core/constants/navigation/routes';

export const routes: Routes = [
    {
        path: ROUTES.DASHBOARD.slice(1),
        component: Dashboard
    },

    // Medical Data Routes
    {
        path: ROUTES.MEDICAL_DATA.MEDICATION_CLASSES.slice(1),
        component: MedicationClasses
    },
    {
        path: ROUTES.MEDICAL_DATA.MOLECULES.slice(1),
        component: Molecules
    },
    {
        path: ROUTES.MEDICAL_DATA.TARGETS.slice(1),
        component: Targets
    },
    {
        path: ROUTES.MEDICAL_DATA.PATHOLOGIES.slice(1),
        component: Pathologies
    },

    // Detection Engine Routes
    {
        path: ROUTES.DETECTION_ENGINE.RULES.slice(1),
        component: Rules
    },
    {
        path: ROUTES.DETECTION_ENGINE.RISK_EFFECTS.slice(1),
        component: RiskEffects
    },
    {
        path: ROUTES.DETECTION_ENGINE.RECOMMENDATIONS.slice(1),
        component: Recommendations
    },
    {
        path: ROUTES.DETECTION_ENGINE.CONDITIONS.slice(1),
        component: Conditions
    },

    // Administration Routes
    {
        path: ROUTES.ADMINISTRATION.USERS.slice(1),
        component: Users
    },
    {
        path: ROUTES.ADMINISTRATION.CONTACTS.slice(1),
        component: Contacts
    },

    // Default Route
    {
        path: '',
        redirectTo: ROUTES.DASHBOARD.slice(1),
        pathMatch: 'full',
    }
];
