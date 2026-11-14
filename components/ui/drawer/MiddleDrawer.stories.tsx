import {Meta, StoryObj} from "@storybook/nextjs-vite";
import MiddleDrawer from "./MiddleDrawer";

const meta = {
  title: "UI/drawer/MiddleDrawer",
  component: MiddleDrawer,
  tags: ["autodocs"],
} satisfies Meta<typeof MiddleDrawer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const MiddleDrawerStory: Story = {};
