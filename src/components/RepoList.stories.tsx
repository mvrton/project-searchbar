import type { Meta, StoryObj } from '@storybook/react';
import { RepoList } from './RepoList';

const meta: Meta<typeof RepoList> = {
  title: 'Components/RepoList',
  component: RepoList,
};

export default meta;

type Story = StoryObj<typeof RepoList>;

export const Default: Story = {
  args: {
    username: 'mvrton',
  },
};
