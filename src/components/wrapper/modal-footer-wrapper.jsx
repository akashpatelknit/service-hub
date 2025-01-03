import { Flex } from "antd";
import { cn } from "../../lib/utils";

const ModalFooterWrapper = ({ className, children }) => {
  return <Flex className={cn(className, "px-4 justify-end gap-3")}>{children}</Flex>;
};

export default ModalFooterWrapper;
