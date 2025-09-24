import loginSVG from '../assets/svg/undraw_enter-password_1kl4.svg';
import FilesSVG from '../assets/svg/undraw_computer-files_7dj6.svg';
import CalendarSVG from '../assets/svg/undraw_date-picker_8qys.svg';
import BankingSVG from '../assets/svg/undraw_online-banking_l9sn.svg';
import SettingsSVG from '../assets/svg/undraw_preferences_2bda.svg';
import SheetSVG from '../assets/svg/undraw_spreadsheets_bh6n.svg';
import ListSVG from '../assets/svg/undraw_task-list_qe3p.svg';
import ProfileSVG from '../assets/svg/undraw_user-account_fvqa.svg';
import DashboardSVG from '../assets/svg/undraw_web-app_141a.svg';

const InputTypes = {
    
}

export const customNodes = [
    {
        id: 'login',
        type: "rectangle",
        label: 'LogIn',
        style: {
            fill: 'undraw_enter-password_1kl4.svg',
            stroke: '#ffffff',
        },
        icon: loginSVG,
        description: '',
        options: ['Email', 'Username', 'Password', 'Terms & Conditions'],
        options2: {
            email:{
                Label: 'User Email',
                isVisible: true,
                validation: true,
                inputType: 'TextBox'
            }
        }

        // <>
        // <text>Label *</text>
        // <img>
        // </>
    },
    {
        id: 'dashboard',
        type: "rectangle",
        label: 'Dashboard',
        style: {
            fill: 'undraw_web-app_141a.svg',
            stroke: '#ffffff',
        },
        icon: DashboardSVG,
        options: ['Profile', 'Settings', 'Admin Settings', 'Stats Page']
    },
    {
        id: 'calendar',
        type: "rectangle",
        label: 'Calendar',
        style: {
            fill: 'undraw_web-app_141a.svg',
            stroke: '#ffffff',
        },
        icon: CalendarSVG,
    },
    {
        id: 'banking',
        type: "rectangle",
        label: 'Statistics',
        style: {
            fill: 'undraw_web-app_141a.svg',
            stroke: '#ffffff',
        },
        icon: BankingSVG,
    },
    {
        id: 'settings',
        type: "rectangle",
        label: 'Settings',
        style: {
            fill: 'undraw_web-app_141a.svg',
            stroke: '#ffffff',
        },
        icon: SettingsSVG,
    },
    {
        id: 'sheet',
        type: "rectangle",
        label: 'Data Sheet',
        style: {
            fill: 'undraw_web-app_141a.svg',
            stroke: '#ffffff',
        },
        icon: SheetSVG,
    },
    {
        id: 'list',
        type: "rectangle",
        label: 'List',
        style: {
            fill: 'undraw_web-app_141a.svg',
            stroke: '#ffffff',
        },
        icon: ListSVG,
    },
    {
        id: 'profile',
        type: "rectangle",
        label: 'User Profile',
        style: {
            fill: 'undraw_web-app_141a.svg',
            stroke: '#ffffff',
        },
        icon: ProfileSVG,
    },
    {
        id: 'files',
        type: "rectangle",
        label: 'Files',
        style: {
            fill: 'undraw_web-app_141a.svg',
            stroke: '#ffffff',
        },
        icon: FilesSVG,
    },
]
