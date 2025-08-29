import {
  Card,
  CardContent,
  CardHeader,
  Divider,
  Typography,
} from "@mui/material";

interface InfoCardProps {
  title: string;
  content: React.ReactNode;
}

const InfoCard: React.FC<InfoCardProps> = ({ title, content }) => {
  return (
    <Card sx={{ mb: 2, width: "100%" }}>
      <CardHeader title={title} titleTypographyProps={{ variant: "h6" }} />
      <Divider />
      <CardContent>
        {typeof content === "string" ? (
          <Typography variant="body1">{content}</Typography>
        ) : (
          content
        )}
      </CardContent>
    </Card>
  );
};

export default InfoCard;
