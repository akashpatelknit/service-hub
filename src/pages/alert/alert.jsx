import { Button } from "antd";
import { alert, area, danger, msg, msg_blue, plus } from "../../assets";
import Time from "../../components/common/time/time";
import { alertData1, alertData2, alertData3 } from "../../lib/data";
import ViewAlert from "../../components/ui/view-alert";

const Alert = () => {
  return (
    <div className="w-full flex flex-col gap-3">
      <div className="flex w-full">
        <Time />
        <div className="flex gap-3 w-full justify-end items-end">
          <div className="min-h-[30px] border-l"></div>
          <Button type="primary">Alert History Log</Button>
        </div>
      </div>
      <div className="flex items-center gap-5 w-full">
        <div className="w-[40%] bg-cardbg  rounded-3xl py-5 pl-7 border">
          <div className="customscrollbar max-h-[800px]  overflow-y-scroll">
            <div className="flex items-center gap-3 text-green-500 font-semibold text-[16px]">
              <img src={alert} alt="" /> Alert
            </div>
            <p className="w-full flex items-start justify-between whitespace-nowrap text-gray-400 my-5 pr-2 text-xs">
              <span>Recent</span>
              <span>View All</span>
            </p>
            <div className="space-y-6">
              {alertData1.map((item, index) => (
                <AlertMessage {...item} key={index} type="alert" />
              ))}
            </div>
            <p className="w-full flex items-start justify-between whitespace-nowrap text-gray-400 my-5 mt-10 pr-2 text-xs">
              <span>Normal</span>
              <span>View All</span>
            </p>
            <div className="space-y-6">
              {alertData1.map((item, index) => (
                <AlertMessage {...item} key={index} type="alert" />
              ))}
            </div>
          </div>
        </div>

        <div className="w-[30%] bg-cardbg  rounded-3xl py-5 pl-5 border">
          <div className="customscrollbarRed max-h-[800px]  overflow-y-scroll">
            <div className="flex items-center gap-3 text-[#FF1919] font-semibold text-[16px]">
              <img src={danger} alt="" /> Emergency Alerts
            </div>
            <p className="w-full flex items-start justify-between whitespace-nowrap text-gray-400 my-5 pr-2 text-xs">
              <span>Recent</span>
              <span>View All</span>
            </p>
            <div className="space-y-6">
              {alertData2.map((item, index) => (
                <AlertMessage {...item} key={index} type="danger" />
              ))}
            </div>
            <p className="w-full flex items-start justify-between whitespace-nowrap text-gray-400 my-5 mt-10 pr-2 text-xs">
              <span>Normal</span>
              <span>View All</span>
            </p>
            <div className="space-y-6">
              {alertData2.map((item, index) => (
                <AlertMessage {...item} key={index} type="danger" />
              ))}
            </div>
          </div>
        </div>

        <div className="w-[30%]">
          <div className="w-full flex flex-col justify-between">
            <div className="rounded-3xl py-5 pl-5 bg-cardbg border">
              <div className="customscrollbar max-h-[370px] overflow-y-scroll">
                <div className="flex items-center gap-3 text-green-500 font-semibold text-[16px]">
                  <img src={area} alt="" /> Air Quality Alerts
                </div>
                <div className="space-y-6 mt-5">
                  {alertData3.map((item, index) => (
                    <AlertMessage {...item} key={index} type="alert-outline" />
                  ))}
                </div>
              </div>
            </div>
            <div className="rounded-3xl py-5 pl-5 bg-cardbg mt-5 border">
              <div className="customscrollbar max-h-[370px] overflow-y-scroll">
                <div className="flex items-center gap-3 text-green-500 font-semibold text-[16px]">
                  <img src={plus} alt="" /> Custom Alerts
                </div>
                <p className="w-full flex items-start justify-between whitespace-nowrap text-gray-400 my-5 pr-2 text-xs">
                  <span>Recent</span>
                  <span>View All</span>
                </p>
                <div className="space-y-6">
                  {alertData3.map((item, index) => (
                    <AlertMessage {...item} key={index} type="alert-outline" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Alert;

const AlertMessage = ({ alertType, timestamp, type }) => {
  return (
    <div className="flex items-center justify-between pr-2">
      <div className="w-[65%]">
        <p className="text-sm ">{alertType}</p>
        <span className="text-muted text-xs">{timestamp}</span>
      </div>
      <div className="flex items-center gap-2">
        {type === "alert" ? (
          () => <span>Mark as Read</span>
        ) : (
          <img
            src={type === "alert" ? msg : type === "danger" ? msg : msg_blue}
            alt=""
          />
        )}
        <ViewAlert type={type} danger={type === "danger" ? true : false} />
        {/* <Button
          type={
            type === "alert" || type === "alert-outline" ? "primary" : "default"
          }
          danger={type === "danger" ? true : false}
          className="h-7 shandow-none px-2"
        >
          View Now
        </Button> */}
      </div>
    </div>
  );
};
