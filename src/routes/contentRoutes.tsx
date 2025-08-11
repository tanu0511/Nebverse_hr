import React, { lazy } from 'react';
import { RouteProps } from 'react-router-dom';
import {
	// componentPagesMenu,
	dashboardPagesMenu,
	demoPagesMenu,
	// gettingStartedPagesMenu,
	// pageLayoutTypesPagesMenu,
} from '../menu';
import Login from '../pages/presentation/auth/Login';

import ViewEmployeePage from '../pages/presentation/hr/ViewEmployeePage';


// import Task from '../pages/presentation/task/Task';

const LANDING = {
	DASHBOARD: lazy(() => import('../pages/presentation/dashboard/DashboardPage')),
	SUMMARY: lazy(() => import('../pages/presentation/SummaryPage')),
	HR: lazy(() => import('../pages/presentation/hr/Employees')),
	// PRIVATEDASHBOARD: lazy(() => import('../pages/presentation/dashboard/DashboardBookingPage')),
	ADVANCEDDASHBOARD: lazy(() => import('../pages/presentation/dashboard/DashboardPage')),
	DESIGNATION: lazy(() => import('../pages/presentation/designation/DesignatonPage')),
};

const SINGLE = {
	BOXED: lazy(() => import('../pages/presentation/single-pages/SingleBoxedPage')),
	FLUID: lazy(() => import('../pages/presentation/single-pages/SingleFluidPage')),

};
const LIST = {
	BOXED: lazy(() => import('../pages/presentation/demo-pages/ListBoxedPage')),
	FLUID: lazy(() => import('../pages/presentation/demo-pages/ListFluidPage')),
};
const GRID = {
	BOXED: lazy(() => import('../pages/presentation/demo-pages/GridBoxedPage')),
	FLUID: lazy(() => import('../pages/presentation/demo-pages/GridFluidPage')),
};
const EDIT = {
	MODERN: lazy(() => import('../pages/presentation/demo-pages/EditModernPage')),
	BOXED: lazy(() => import('../pages/presentation/demo-pages/EditBoxedPage')),
	FLUID: lazy(() => import('../pages/presentation/demo-pages/EditFluidPage')),
	WIZARD: lazy(() => import('../pages/presentation/demo-pages/EditWizardPage')),
	IN_CANVAS: lazy(() => import('../pages/presentation/demo-pages/EditInCanvasPage')),
	IN_MODAL: lazy(() => import('../pages/presentation/demo-pages/EditInModalPage')),
};
const PRICING = {
	PRICING_TABLE: lazy(() => import('../pages/presentation/pricing/PricingTablePage')),
};

const AUTH = {
	PAGE_404: lazy(() => import('../pages/presentation/auth/Page404')),
};
const APP = {
	PROJECT_MANAGEMENT: {
		PROJECTS_LIST: lazy(
			() => import('../pages/presentation/project-management/ProjectManagementsList'),
		),
		PROJECT: lazy(
			() => import('../pages/presentation/project-management/ProjectManagementsProject'),
		),
	},
	KNOWLEDGE: {
		GRID: lazy(() => import('../pages/presentation/knowledge/KnowledgeGridPage')),
		VIEW: lazy(() => import('../pages/presentation/knowledge/KnowledgeViewPage')),
	},
	SALES: {
		TRANSACTIONS: lazy(() => import('../pages/presentation/sales/TransActionsPage')),
		PRODUCTS: lazy(() => import('../pages/presentation/sales/SalesListPage')),
		PRODUCTS_GRID: lazy(() => import('../pages/presentation/sales/ProductsGridPage')),
		PRODUCTS_VIEW: lazy(() => import('../pages/presentation/sales/ProductViewPage')),
	},
	APPOINTMENT: {
		//	CALENDAR: lazy(() => import('../pages/presentation/appointment/CalendarPage')),
		EMPLOYEE_LIST: lazy(() => import('../pages/presentation/appointment/EmployeeList')),
		EMPLOYEE_VIEW: lazy(() => import('../pages/presentation/appointment/EmployeePage')),
		APPOINTMENT_LIST: lazy(() => import('../pages/presentation/appointment/AppointmentList')),
	},
	CRM: {
		CRM_DASHBOARD: lazy(() => import('../pages/presentation/crm/CrmDashboard')),
		CUSTOMERS: lazy(() => import('../pages/presentation/crm/CustomersList')),
		CUSTOMER: lazy(() => import('../pages/presentation/crm/Customer')),
		 // ...other CRM routes...
  TICKET_PREVIEW: lazy(() => import('../pages/presentation/crm/TicketPreviewPage')),

		
	},
	CHAT: {
		WITH_LIST: lazy(() => import('../pages/presentation/chat/WithListChatPage')),
		ONLY_LIST: lazy(() => import('../pages/presentation/chat/OnlyListChatPage')),
	},
	HR: {
		DESIGNATION: lazy(() => import('../pages/presentation/designation/DesignatonPage')),
		EMPLOYEES: lazy(() => import('../pages/presentation/hr/Employees')),
		DEPARTMENT: lazy(() => import('../pages/presentation/department/Department')),
		APPRECIATION: lazy(() => import('../pages/presentation/appreciation/Appreciation')),
		SHIFTROASTER: lazy(() => import('../pages/presentation/shiftRoaster/ShiftRoaster')),
		LEAVES: lazy(() => import('../pages/presentation/leaves/Leaves')),
		HOLIDAY: lazy(() => import('../pages/presentation/holiday/Holiday')),
		ATTENDANCE: lazy(() => import('../pages/presentation/attendance/Attendance'))
	},
	WORK:{
		PROJECT: lazy(() => import('../pages/presentation/project/ProjectPage')),
		// PROJECT_VIEW: lazy(()=> import('../pages/presentation/project/ProjectViewPage')),		
		TIMESHEET: lazy(() => import('../pages/presentation/timesheet/TimeSheet')),
		CONTRACT: lazy(() => import('../pages/presentation/contract/Contract')),
		PROJECTROADMAP: lazy(()=>import('../pages/presentation/project/ProjectRoad')),
        TASKPAGE : lazy(()=>import('../pages/presentation/task/CommanUpcomingEvents')),
		// TASKMANGMENTPAGE: lazy(()=>import('../pages/presentation/task/TaskMangmentPage')),
		// CALENDER: lazy(()=>import('../pages/presentation/task/CalenderPage')),
		
	},
	LEAD:{
		LEAD_CONTACTS: lazy(()=> import('../pages/presentation/lead/Lead')),
		DEALS: lazy(()=> import('../pages/presentation/deals/Deals')),
		STAGEPAGE: lazy(() => import('../pages/presentation/deals/StagePage')),
		
	},
	CLIENT:{
		CLIENT : lazy(()=>import('../pages/presentation/client/ClientPage')),
		CLIENT_VIEW: lazy(()=>import('../pages/presentation/client/CustomerViewPage')),
	},
    PURCHASE:{
		PRODUCTS: lazy(() => import('../pages/presentation/products/Products')),
		VENDOR_CREDIT: lazy(()=>import('../pages/presentation/vendorcredit/VendorCredit')),
		INVENTORY: lazy(()=>import('../pages/presentation/inventory/Inventory')),
		VENDOR: lazy(()=>import('../pages/presentation/vendor/VendorPage')),
		VENDORDETAILSPAGE: lazy(()=>import('../pages/presentation/vendor/VendorDetailsPage')),
		BILLS : lazy(()=>import('../pages/presentation/bills/BillsPage'))
	},
	RECRUIT:{
		SKILLS: lazy(()=> import('../pages/presentation/skills/SkillsPage')),
		REPORTS: lazy(()=> import('../pages/presentation/reports/ReportPage')),
		JOBS : lazy(()=>import('../pages/presentation/jobs/JobPage')),
		OFFERLETTER:lazy(()=>import('../pages/presentation/offerletter/OfferLetter'))
		// INTERVIEWSCHEDULE: lazy(()=>import('../pages/presentation/interviewSchedule/InterviewSchedule'))
	},

	LETTER:{
		GENERATE: lazy(()=>import('../pages/presentation/genrate/GenratePage')),
		TEMPLATE: lazy(()=>import('../pages/presentation/template/Template'))
	},
   MESSAGE:{
	MESSAGE: lazy(()=>import('../pages/presentation/message/ChatMessage')),
   },
   KNOWLEDGEBASE:{
	KNOWLEDGEBASE: lazy(()=>import('../pages/presentation/knowledgeBase/KnowledgeBasePage'))
   },
   ASSETS:{
	ASSETS: lazy(()=>import('../pages/presentation/assets/Assets'))
   },
   QRCODE:{
	QRCODE: lazy(()=>import('../pages/presentation/qr/QrPage'))
   },
   TICKET:{
       TICKET: lazy(()=>import('../pages/presentation/ticket/TicketPage')),
	//    TICKETPREVIEWPAGE: lazy(()=>import('../pages/presentation/ticket/TicketPreviewForm'))
   },
   SETTINGS:{
	SETTINGMAIN: lazy(() => import('../pages/presentation/settings/SettingMain')),
   }
};
// const PAGE_LAYOUTS = {
// 	HEADER_SUBHEADER: lazy(() => import('../pages/presentation/page-layouts/HeaderAndSubheader')),
// 	HEADER: lazy(() => import('../pages/presentation/page-layouts/OnlyHeader')),
// 	SUBHEADER: lazy(() => import('../pages/presentation/page-layouts/OnlySubheader')),
// 	CONTENT: lazy(() => import('../pages/presentation/page-layouts/OnlyContent')),
// 	BLANK: lazy(() => import('../pages/presentation/page-layouts/Blank')),
// 	ASIDE: lazy(() => import('../pages/presentation/aside-types/DefaultAsidePage')),
// 	MINIMIZE_ASIDE: lazy(() => import('../pages/presentation/aside-types/MinimizeAsidePage')),
// };


const presentation: RouteProps[] = [
	
{
		path: dashboardPagesMenu.hr.path,
		element: <LANDING.HR />,
	},

	
	{
		path: dashboardPagesMenu.hr.path,
		element: <LANDING.ADVANCEDDASHBOARD />,
	},
	{
		path: dashboardPagesMenu.hr.subMenu.employees.path,
		element: <APP.HR.EMPLOYEES />,
	},
	{
		path:'/employees/view/:id',
		element:<ViewEmployeePage/>
	},
	{
		path: dashboardPagesMenu.hr.subMenu.designation.path,
		element: <APP.HR.DESIGNATION />,
	},
	{
		path: dashboardPagesMenu.hr.subMenu.department.path,
		element: <APP.HR.DEPARTMENT />,
	},
	{
		path: dashboardPagesMenu.hr.subMenu.appreciation.path,
		element: <APP.HR.APPRECIATION />,
	},
	{
		path: dashboardPagesMenu.hr.subMenu.shiftroaster.path,
		element: <APP.HR.SHIFTROASTER />,
	},
	{
		path: dashboardPagesMenu.hr.subMenu.leaves.path,
		element: <APP.HR.LEAVES />,
	},
	{
		path: dashboardPagesMenu.hr.subMenu.holiday.path,
		element: <APP.HR.HOLIDAY />,
	},
	{
		path: dashboardPagesMenu.hr.subMenu.attendance.path,
		element: <APP.HR.ATTENDANCE />,
	},
	/** ************************************************** */
	/**
	 * Single Pages
	 */
	{
		path: demoPagesMenu.singlePages.subMenu.boxedSingle.path,
		element: <SINGLE.BOXED />,
	},
	{
		path: demoPagesMenu.singlePages.subMenu.fluidSingle.path,
		element: <SINGLE.FLUID />,
	},

	/**
	 * List
	 */
	{
		path: demoPagesMenu.listPages.subMenu.listBoxed.path,
		element: <LIST.BOXED />,
	},
	{
		path: demoPagesMenu.listPages.subMenu.listFluid.path,
		element: <LIST.FLUID />,
	},

	/**
	 * Grid
	 */
	{
		path: demoPagesMenu.gridPages.subMenu.gridBoxed.path,
		element: <GRID.BOXED />,
	},
	{
		path: demoPagesMenu.gridPages.subMenu.gridFluid.path,
		element: <GRID.FLUID />,
	},

	/**
	 * Edit
	 */
	{
		path: demoPagesMenu.editPages.subMenu.editModern.path,
		element: <EDIT.MODERN />,
	},
	{
		path: demoPagesMenu.editPages.subMenu.editBoxed.path,
		element: <EDIT.BOXED />,
	},
	{
		path: demoPagesMenu.editPages.subMenu.editFluid.path,
		element: <EDIT.FLUID />,
	},
	{
		path: demoPagesMenu.editPages.subMenu.editWizard.path,
		element: <EDIT.WIZARD />,
	},
	{
		path: demoPagesMenu.editPages.subMenu.editInCanvas.path,
		element: <EDIT.IN_CANVAS />,
	},
	{
		path: demoPagesMenu.editPages.subMenu.editInModal.path,
		element: <EDIT.IN_MODAL />,
	},

	{
		path: demoPagesMenu.pricingTable.path,
		element: <PRICING.PRICING_TABLE />,
	},

	/**
	 * END - Pages
	 */

	/**
	 * Auth Page
	 */
	{
		path: demoPagesMenu.page404.path,
		element: <AUTH.PAGE_404 />,
	},
	{
		path: demoPagesMenu.login.path,
		element: <Login />,
	},
	{
		path: demoPagesMenu.signUp.path,
		element: <Login isSignUp />,
	},

	/**
	 * App
	 */

	/**
	 * App > Project Management
	 */
	{
		path: demoPagesMenu.projectManagement.subMenu.list.path,
		element: <APP.PROJECT_MANAGEMENT.PROJECTS_LIST />,
	},
	{
		path: `${demoPagesMenu.projectManagement.subMenu.itemID.path}/:id`,
		element: <APP.PROJECT_MANAGEMENT.PROJECT />,
	},

	/**
	 * App > Knowledge
	 */
	// {
	// 	path: demoPagesMenu.knowledge.subMenu.grid.path,
	// 	element: <APP.KNOWLEDGE.GRID />,
	// },
	// {
		// path: `${demoPagesMenu.knowledge.subMenu.itemID.path}/:id`,
	// 	element: <APP.KNOWLEDGE.VIEW />,
	// },

	/**
	 * App > Sales
	 */
	{
		path: demoPagesMenu.sales.subMenu.transactions.path,
		element: <APP.SALES.TRANSACTIONS />,
	},
	{
		path: demoPagesMenu.sales.subMenu.salesList.path,
		element: <APP.SALES.PRODUCTS />,
	},
	{
		path: demoPagesMenu.sales.subMenu.productsGrid.path,
		element: <APP.SALES.PRODUCTS_GRID />,
	},
	{
		path: `${demoPagesMenu.sales.subMenu.productID.path}/:id`,
		element: <APP.SALES.PRODUCTS_VIEW />,
	},

	/**
	 * App > Appointment
	 */
	// {
	// 	path: demoPagesMenu.appointment.subMenu.calendar.path,
	// 	element: <APP.APPOINTMENT.CALENDAR />,
	// },
	{
		path: demoPagesMenu.appointment.subMenu.employeeList.path,
		element: <APP.APPOINTMENT.EMPLOYEE_LIST />,
	},
	{
		path: `${demoPagesMenu.appointment.subMenu.employeeID.path}/:id`,
		element: <APP.APPOINTMENT.EMPLOYEE_VIEW />,
	},
	{
		path: demoPagesMenu.appointment.subMenu.appointmentList.path,
		element: <APP.APPOINTMENT.APPOINTMENT_LIST />,
	},

	/**
	 * App > CRM
	 */
	{
		path: demoPagesMenu.crm.subMenu.dashboard.path,
		element: <APP.CRM.CRM_DASHBOARD />,
	},
	{
		path: demoPagesMenu.crm.subMenu.customersList.path,
		element: <APP.CRM.CUSTOMERS />,
	},
	{
		path: `${demoPagesMenu.crm.subMenu.customerID.path}/:id`,
		element: <APP.CRM.CUSTOMER />,
	},

	/**
	 * App > Chat
	 */
	{
		path: demoPagesMenu.chat.subMenu.withListChat.path,
		element: <APP.CHAT.WITH_LIST />,
	},
	{
		path: demoPagesMenu.chat.subMenu.onlyListChat.path,
		element: <APP.CHAT.ONLY_LIST />,
	},

	/**
	 * END - App
	 */

	/** ************************************************** */

	/**
	 * Page Layout Types
	 */
	// {
	// 	path: pageLayoutTypesPagesMenu.blank.path,
	// 	element: <PAGE_LAYOUTS.BLANK />,
	// },
	// {
	// 	path: pageLayoutTypesPagesMenu.pageLayout.subMenu.headerAndSubheader.path,
	// 	element: <PAGE_LAYOUTS.HEADER_SUBHEADER />,
	// },
	// {
	// 	path: pageLayoutTypesPagesMenu.pageLayout.subMenu.onlyHeader.path,
	// 	element: <PAGE_LAYOUTS.HEADER />,
	// },
	// {
	// 	path: pageLayoutTypesPagesMenu.pageLayout.subMenu.onlySubheader.path,
	// 	element: <PAGE_LAYOUTS.SUBHEADER />,
	// },
	// {
	// 	path: pageLayoutTypesPagesMenu.pageLayout.subMenu.onlyContent.path,
	// 	element: <PAGE_LAYOUTS.CONTENT />,
	// },
	// {
	// 	path: pageLayoutTypesPagesMenu.asideTypes.subMenu.defaultAside.path,
	// 	element: <PAGE_LAYOUTS.ASIDE />,
	// },
	// {
	// 	path: pageLayoutTypesPagesMenu.asideTypes.subMenu.minimizeAside.path,
	// 	element: <PAGE_LAYOUTS.MINIMIZE_ASIDE />,
	// },
];
const contents = [...presentation];

export default contents;