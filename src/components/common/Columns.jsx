const DateColumn = () => ({
  title: "Date & Time",
  dataIndex: "date",
});

const OrderNumberColumn = () => ({
  title: "Order Number",
  dataIndex: "orderNumber",
});

const ProductColumn = () => ({
  title: "Product",
  dataIndex: "product",
});

const AmountColumn = () => ({
  title: "Amount",
  dataIndex: "amount",
});

const StatusColumn = () => ({
  title: "Status",
  dataIndex: "status",
});

const LocationColumn = () => ({
  title: "Location",
  dataIndex: "location",
});

const ProfileImageColumn = () => ({
  title: "Profile",
  width: "5%",
  render: () => (
    <img
      src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png"
      style={{
        width: 40,
        height: 40,
        borderRadius: "50%",
      }}
    />
  ),
});

const PhoneNoColumn = () => ({
  title: "Phone Number",
  dataIndex: "phoneNumber",
});

const VendorNameColumn = () => ({
  title: "Vendor Name",
  dataIndex: "vendorName",
});

const UserNameColumn = () => ({
  title: "User Name",
  dataIndex: "userName",
});

const AddressColumn = () => ({
  title: "Address",
  dataIndex: "address",
});

export {
  AddressColumn,
  UserNameColumn,
  DateColumn,
  OrderNumberColumn,
  ProductColumn,
  AmountColumn,
  StatusColumn,
  LocationColumn,
  ProfileImageColumn,
  PhoneNoColumn,
  VendorNameColumn,
};
