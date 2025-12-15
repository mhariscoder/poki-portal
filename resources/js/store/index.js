import useApartmentStore from './apartment'
import useAuthStore from './auth'
import useBillStore from './bill'
import useCompanyStore from './company'
import useDashboardStore from './dashboard'
import useModuleStore from './module'
import usePaymentStore from './payment'
import useUserStore from './user'
import useVendorStore from './vendor'

const store = { useUserStore, useDashboardStore, useModuleStore, useAuthStore, useCompanyStore, useApartmentStore, usePaymentStore, useBillStore, useVendorStore }

export default store
