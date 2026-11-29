'use client'

import OrderDetailsPage from '@/components/module/workorder/order-details-page';
import Breadcrumb from '@/shared/breadcrumb';
import { useSearchParams } from 'next/navigation';


const OrderDetails = () => {
  const params = useSearchParams()
  const id = params.get('id')

  const backHref = '/admin-dashboard/workorder/all-workorder'
  return (
    <div className=" mx-auto py-6 w-full px-4">
      <Breadcrumb
        backHref={backHref}
        back="All Orders"
        current="Order Details"
      />
      <OrderDetailsPage
        id={id as string}
        backHref={backHref}
      />
    </div>
  );
};

export default OrderDetails;