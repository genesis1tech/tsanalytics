import React from 'react';
import PropTypes from 'prop-types';
import { Drawer, List, ListItem, ListItemText } from '@mui/material';

const Sidebar: React.FC = () => {
    return (
        <Drawer variant="permanent" anchor="left" sx={{ width: 240 }}>
            <List>
                <ListItem button>
                    <ListItemText primary="Dashboard" />
                </ListItem>
                <ListItem button>
                    <ListItemText primary="Reports" />
                </ListItem>
                <ListItem button>
                    <ListItemText primary="Settings" />
                </ListItem>
            </List>
        </Drawer>
    );
};

Sidebar.propTypes = {
    children: PropTypes.node,
};

export default Sidebar;