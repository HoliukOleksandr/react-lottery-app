import { Card } from 'react-bootstrap';
function AboutPage() {
    return (
        <Card className="p-4 shadow-sm">
            <Card.Title>Про нас</Card.Title>
            <Card.Text>Це застосунок для проведення лотереї, створений в рамках лабораторної роботи.</Card.Text>
        </Card>
    );
}
export default AboutPage;