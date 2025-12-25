
import { Layout } from '../Layout';
import { SnippetList } from '../SnippetList/SnippetList';
import { SnippetDetail } from './SnippetDetail';

export default function Dashboard() {
    return (
        <Layout sidebar={<SnippetList />}>
            <SnippetDetail />
        </Layout>
    );
}
