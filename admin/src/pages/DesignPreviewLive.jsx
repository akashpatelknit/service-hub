import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '@/components/common/header/header';
import Sidebar from '@/components/common/sidebar/main-sidebar';
import {
  CategoryScreen,
  SubCategoryScreen,
  ServiceGroupScreen,
  ServiceScreen,
  AddOnScreen,
  VendorServiceRequestsScreen,
} from '@/features/service-catalog';
import { CustomerScreen } from '@/features/customer-management';

// Temporary smoke-test route — renders the REAL migrated Screens (not a recreation)
// so the Step 4 migration can be checked end-to-end without a live backend session.
// API calls will fail (no backend running) so tables render their empty state, but
// this still exercises the actual PageHeader/DataTable/Button wiring in each screen.
// Delete this file + its route once Step 4 is signed off.
const SCREENS = {
  category: CategoryScreen,
  subcategory: SubCategoryScreen,
  servicegroup: ServiceGroupScreen,
  service: ServiceScreen,
  addon: AddOnScreen,
  vendorrequests: VendorServiceRequestsScreen,
  customer: CustomerScreen,
};

const DesignPreviewLive = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [searchParams] = useSearchParams();
  const Screen = SCREENS[searchParams.get('screen')] ?? CategoryScreen;

  return (
    <div className="flex h-screen overflow-hidden bg-page dark:bg-page-dark transition-theme">
      <div className={`transition-all duration-300 ease-in-out ${collapsed ? 'w-[80px]' : 'w-[256px]'}`}>
        <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      </div>
      <div className="flex flex-col flex-1 min-w-0">
        <Header collapsed={collapsed} setCollapsed={setCollapsed} />
        <div className="flex-1 p-8 mt-[70px] overflow-auto transition-theme">
          <Screen />
        </div>
      </div>
    </div>
  );
};

export default DesignPreviewLive;
