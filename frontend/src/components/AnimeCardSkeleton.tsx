import { Box, Skeleton, Card, CardContent } from "@mui/material";

interface AnimeCardSkeletonProps {
  height?: number;
}

const AnimeCardSkeleton = ({ height = 400 }: AnimeCardSkeletonProps) => {
  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        transition: "all 0.3s ease",
        bgcolor: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(10px)",
        borderRadius: 3,
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      <Skeleton
        variant="rectangular"
        width="100%"
        height={height}
        animation="wave"
      />
      <CardContent sx={{ flexGrow: 1, p: 3 }}>
        <Skeleton variant="text" width="80%" height={24} />
        <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
          <Skeleton variant="rounded" width={60} height={24} />
          <Skeleton variant="rounded" width={60} height={24} />
        </Box>
      </CardContent>
    </Card>
  );
};

export default AnimeCardSkeleton;
