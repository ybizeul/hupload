import './Message.css';

import { Typography, TypographyProps } from "@mantine/core";
import { marked } from 'marked';

interface MessageProps {
    value: string;
}
export function Message(props: MessageProps&TypographyProps){
    const { value, ...typographyProps } = props;
    return (
        <Typography {...typographyProps} flex="1" fs="sm" maw="100%">
            <div className="message" dangerouslySetInnerHTML={{ __html: marked.parse(value)}}></div>
        </Typography>
    )
}