import React from 'react';
import { Container, Typography } from '@mui/material';

const Content: React.FC = () => {
    return (
        <Container>
            <Typography variant="h4" gutterBottom>
                Dashboard Overview
            </Typography>
            <Typography paragraph>
                This is the main content area of the dashboard.
            </Typography>
        </Container>
    );
};

export default Content;