import type { DemoConfig } from '../../pages/Components/Demo/types';

import MAlertDemo from './MAlert/demo';
import MActionBarDemo from './MActionBar/demo';
import MActionSheetDemo from './MActionSheet/demo';
import MActionSheetGridDemo from './MActionSheetGrid/demo';
import MSwipeActionDemo from './MSwipeAction/demo';
import MButtonDemo from './MButton/demo';
import MCarouselDemo from './MCarousel/demo';
import MCheckboxDemo from './MCheckbox/demo';
import MInputDemo from './MInput/demo';
import MInputNumberDemo from './MInputNumber/demo';
import MSignatureDemo from './MSignature/demo';
import MSearchBarDemo from './MSearchBar/demo';
import MImageDemo from './MImage/demo';
import MMasonryDemo from './MMasonry/demo';
import MSelectDemo from './MSelect/demo';
import MCascaderDemo from './MCascader/demo';
import MRadioDemo from './MRadio/demo';
import MPaginationDemo from './MPagination/demo';
import MSwitchDemo from './MSwitch/demo';
import MSliderDemo from './MSlider/demo';
import MRateDemo from './MRate/demo';
import MUploadDemo from './MUpload/demo';
import MTextareaDemo from './MTextarea/demo';
import MDialogDemo from './MDialog/demo';
import MLoadingDemo from './MLoading/demo';
import MDrawerDemo from './MDrawer/demo';
import MProgressDemo from './MProgress/demo';
import MSkeletonDemo from './MSkeleton/demo';
import MToastDemo from './MToast/demo';
import MMessageDemo from './MMessage/demo';
import MNavBarDemo from './MNavBar/demo';
import MWatermarkDemo from './MWatermark/demo';
import MGridDemo from './MGrid/demo';
import MLayoutDemo from './MLayout/demo';
import MListDemo from './MList/demo';
import MTableDemo from './MTable/demo';
import MTabsDemo from './MTabs/demo';
import MTagDemo from './MTag/demo';
import MMenuDemo from './MMenu/demo';
import MCollapseDemo from './MCollapse/demo';
import MEmptyDemo from './MEmpty/demo';
import MIntroDemo from './MIntro/demo';
import MStepsDemo from './MSteps/demo';
import MCalendarDemo from './MCalendar/demo';
import MColorPickerDemo from './MColorPicker/demo';
import MDateTimePickerDemo from './MDateTimePicker/demo';
import MFormDemo from './MForm/demo';
import MPopoverDemo from './MPopover/demo';
import MTreeDemo from './MTree/demo';

// 各移动端组件 demo 配置的统一注册表
export const mobileDemoConfigs: Record<string, DemoConfig> = {
  MButton: MButtonDemo,
  MCarousel: MCarouselDemo,
  MInput: MInputDemo,
  MInputNumber: MInputNumberDemo,
  MSignature: MSignatureDemo,
  MSearchBar: MSearchBarDemo,
  MImage: MImageDemo,
  MMasonry: MMasonryDemo,
  MSelect: MSelectDemo,
  MCascader: MCascaderDemo,
  MAlert: MAlertDemo,
  MActionBar: MActionBarDemo,
  MActionSheet: MActionSheetDemo,
  MActionSheetGrid: MActionSheetGridDemo,
  MSwipeAction: MSwipeActionDemo,
  MCheckbox: MCheckboxDemo,
  MRadio: MRadioDemo,
  MPagination: MPaginationDemo,
  MSwitch: MSwitchDemo,
  MSlider: MSliderDemo,
  MRate: MRateDemo,
  MUpload: MUploadDemo,
  MTextarea: MTextareaDemo,
  MDialog: MDialogDemo,
  MLoading: MLoadingDemo,
  MDrawer: MDrawerDemo,
  MProgress: MProgressDemo,
  MSkeleton: MSkeletonDemo,
  MToast: MToastDemo,
  MMessage: MMessageDemo,
  MNavBar: MNavBarDemo,
  MWatermark: MWatermarkDemo,
  MGrid: MGridDemo,
  MLayout: MLayoutDemo,
  MList: MListDemo,
  MTable: MTableDemo,
  MTabs: MTabsDemo,
  MTag: MTagDemo,
  MMenu: MMenuDemo,
  MCollapse: MCollapseDemo,
  MEmpty: MEmptyDemo,
  MIntro: MIntroDemo,
  MSteps: MStepsDemo,
  MCalendar: MCalendarDemo,
  MColorPicker: MColorPickerDemo,
  MDateTimePicker: MDateTimePickerDemo,
  MForm: MFormDemo,
  MPopover: MPopoverDemo,
  MTree: MTreeDemo
};
