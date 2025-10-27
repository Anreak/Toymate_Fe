import React from 'react';
import {Avatar, List, Typography} from 'antd';
import type {IConversation} from "../../../types/chat.type.ts";
import {useSelector} from 'react-redux';
import {getUserId} from "../../../store/reducers/auth.ts";
import clsx from 'clsx';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/vi';

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(relativeTime);
dayjs.tz.setDefault('Asia/Ho_Chi_Minh');
dayjs.locale('vi');
const {Text} = Typography;

interface ConversationListProps {
    conversations: IConversation[];
    activePartnerId: string | null;
    onSelectPartner: (partnerId: string) => void;
    loading: boolean;
}

const ConversationList: React.FC<ConversationListProps> = ({
                                                               conversations,
                                                               activePartnerId,
                                                               onSelectPartner,
                                                               loading
                                                           }) => {
    const thisUserId = useSelector(getUserId);
    console.log(loading)
    return (
        <List className="h-full min-h-0 overflow-y-auto"
              dataSource={conversations}
              renderItem={item => {
                  const partnerId = item.user1Id === thisUserId ? item.user2Id : item.user1Id;
                  const partnerName = item.user1Id === thisUserId ? item.user2Name : item.user1Name;
                  const firstLetter = partnerName.charAt(0).toUpperCase();
                  return (
                      <List.Item
                          onClick={() => onSelectPartner(partnerId)}
                          className={clsx(
                              '!p-4 cursor-pointer hover:bg-gray-100',
                              partnerId === activePartnerId && '!bg-blue-50 border-r-4 border-blue-500'
                          )}
                      >
                          <List.Item.Meta
                              avatar={<Avatar size={48}>{firstLetter}</Avatar>}
                              title={<Text strong>{partnerName}</Text>}
                          />
                          <Text type="secondary"
                                className="text-xs self-start">{dayjs.utc(item.lastUpdated).tz().fromNow()}
                          </Text>
                      </List.Item>
                  )
              }}
        />
    );
};
export default ConversationList;