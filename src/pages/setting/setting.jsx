import { Checkbox, Input, Select, Switch, Tabs } from 'antd'
import Icon from '../../lib/Icon'
import { Button } from '../../components/ui/button'
import Time from '../../components/common/time/time'
import AddModal from './components/add-modal'
import TableLayout from './components/table-layout'

const { Option } = Select

const Setting = () => {
    const tabItems = [
        {
            label: 'Company',
            key: '1',
            children: <TableLayout tableName="Company" />
        },
        {
            label: 'Branch',
            key: '2',
            children: <TableLayout tableName="Branch" />
        },
        {
            label: 'Department',
            key: '3',
            children: <TableLayout tableName="Department" />
        },
        {
            label: 'Designation',
            key: '4',
            children: <TableLayout tableName="Designation" />
        }
    ]
    return (
        <div className="w-full flex flex-col gap-3">
            <div className="flex w-full">
                <Time />
                {/* <div className="flex gap-3 w-full justify-end items-end overflow-hidden">
          <div className="flex items-center justify-center gap-3">
            <AddModal tableName="Company" />
            <AddModal tableName="Branch" />
            <AddModal tableName="Department" />
            <AddModal tableName="Designation" />
          </div>
        </div> */}
            </div>
            <div className="w-full h-full rounded-3xl p-5 bg-cardbg relative border">
                <div className=" absolute right-4 top-3">
                    <div className="flex gap-5 items-center ml-10">
                        <Button variant="secondary-sm">
                            <Icon type="cancel" /> Cancel
                        </Button>
                        <Button variant="primary">
                            <Icon type="download" /> Save
                        </Button>
                    </div>
                </div>
                <div className="grid grid-cols-1 gap-10 mt-3">
                    <div className="flex flex-col gap-10">
                        <div className="">
                            <h3 className="text-xl font-semibold">1. User Role.</h3>
                            <div className="flex gap-5 items-center pl-8 mt-5">
                                <div className="flex flex-col gap-3 justify-center">
                                    <p className="text-green-500 font-semibold">Admin</p>
                                    <p>Superviser</p>
                                    <p>User</p>
                                </div>
                                <div className="border-l border-2 border-[#5E5E5E] self-stretch"></div>
                                <div className="flex items-center gap-5 flex-wrap">
                                    <Checkbox className="flex items-center text-[18px] gap-3 text-[#5E5E5E] font-medium">Records</Checkbox>
                                    {['Records', 'Save data', 'Add or Remove Users', 'Account access', 'Other all permission'].map((item, i) => (
                                        <Checkbox
                                            key={i}
                                            className="flex items-center text-[16px] gap-3 text-[#5E5E5E] font-medium">
                                            {item}
                                        </Checkbox>
                                    ))}
                                </div>
                            </div>
                        </div>
                        {/* <div className="">
              <h3 className="text-xl font-semibold">2. Device Settings</h3>
              <div
                className="flex gap-5 items-start pl-8 mt-5 overflow-y-scroll customscrollbar"
                style={{ maxHeight: "400px", minWidth: "350px" }}
              >
                <div className="flex flex-col justify-center items-center  w-full">
                  {Array(17)
                    .fill()
                    .map((_, i) => (
                      <div
                        key={i}
                        style={{ gridTemplateColumns: ".5fr 0.2fr 1fr" }}
                        className="grid items-center justify-between h-12 w-full"
                      >
                        <p>Device {i + 1}</p>
                        <div className="border-l border-2 border-[#5E5E5E] bg-red-300 w-[2px] self-stretch"></div>
                        <div className="flex gap-5 items-center ml-10" key={i}>
                          <Button variant="primary" className="gap-1 px-1">
                            <Icon type="edit" /> Edit
                          </Button>
                          <button className="btn bg-[#AFAFB0] flex gap-2 items-center justify-center border-none text-white px-2 h-7 rounded-md font-medium text-xs">
                            <Icon type="update" /> Update
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div> */}
                    </div>
                    <div className="flex flex-col gap-10">
                        {/* <div className="">
              <h3 className="text-xl font-semibold">3. Alert Settings</h3>
              <div className="flex gap-5  pl-8 mt-5">
                <div className="flex flex-col gap-3">
                  <p className="text-green-500 font-semibold whitespace-nowrap">
                    AdmThreshold Adjustment
                  </p>
                  <p className="mt-5">Notification Setting</p>
                </div>
                <div className="border-l border-2 border-[#5E5E5E] self-stretch"></div>
                <div className="flex items-center gap-5 flex-wrap">
                  <label className="flex items-center gap-3 text-[#5E5E5E] font-medium whitespace-nowrap">
                    Input Threshold
                    <Input placeholder=">75%" />
                  </label>

                  <div className="flex flex-col gap-2">
                    {["Email", "SMS", "In app"].map((item, i) => (
                      <label
                        key={i}
                        className="inline-flex items-center cursor-pointer"
                      >
                        <span className="mr-3 text-sm font-medium min-w-14">
                          {item}
                        </span>
                        <Switch />
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div> */}
                        {/* <div className="">
              <h3 className="text-xl font-semibold">4. General Settings</h3>
              <div className="flex gap-5 items-center pl-8 mt-5">
                <div className="flex flex-col gap-5 justify-center">
                  <p className="text-green-500 font-semibold">Time Zone</p>
                  <p>Language </p>
                  <p>System Preferences</p>
                </div>
                <div className="border-l border-2 border-[#5E5E5E] self-stretch"></div>
                <div className="flex flex-col items-center gap-5 flex-wrap">
                  {[1, 2, 3].map((item, i) => (
                    <label
                      key={i}
                      className="flex items-center gap-3 text-[#5E5E5E] font-medium whitespace-nowrap"
                    >
                      Select
                      <Select className="w-52">
                        <Option value="1">Option 1</Option>
                        <Option value="1">Option 2</Option>
                        <Option value="1">Option 3</Option>
                      </Select>
                    </label>
                  ))}
                </div>
              </div>
            </div> */}
                    </div>
                </div>
            </div>
            <Tabs
                type="card"
                className="mt-5"
                items={tabItems}
            />
        </div>
    )
}

export default Setting
