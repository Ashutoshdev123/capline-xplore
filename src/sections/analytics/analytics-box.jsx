import { React, useState, useEffect } from "react";
import { useDispatch, useSelector } from 'react-redux';

import SortIcon from '@mui/icons-material/Sort';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { 
  Box, 
  Card, 
  Menu, 
  Tooltip,
  MenuItem,
  useTheme,
  Typography,
  IconButton,
  CardContent,
  useMediaQuery,
  LinearProgress
} from "@mui/material";

import { ANALYTICS_ACTION } from 'src/redux/analytics/actions';

const TopWords = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  const dispatch = useDispatch();
  const { topWordsSearch = [] } = useSelector((state) => state.analyticsReducer);
  
  const [sortedWords, setSortedWords] = useState([]);
  const [sortAnchor, setSortAnchor] = useState(null);
  const [maxFrequency, setMaxFrequency] = useState(0);

  const handleSortClick = (event) => setSortAnchor(event.currentTarget);
  const handleSortClose = () => setSortAnchor(null);

  const sortOptions = {
    frequency: {
      asc: () => [...sortedWords].sort((a, b) => a.frequency - b.frequency),
      desc: () => [...sortedWords].sort((a, b) => b.frequency - a.frequency),
    },
    alphabetical: {
      asc: () => [...sortedWords].sort((a, b) => a.word.localeCompare(b.word)),
      desc: () => [...sortedWords].sort((a, b) => b.word.localeCompare(a.word)),
    }
  };

  const handleSort = (sortType, direction) => {
    const sortedData = sortOptions[sortType][direction]();
    setSortedWords(sortedData);
    handleSortClose();
  };

  useEffect(() => {
    dispatch({
      type: ANALYTICS_ACTION.TOP_WORDS,
      payload: {},
    });
  }, [dispatch]);

  useEffect(() => {
    if (topWordsSearch.length > 0) {
      setSortedWords(topWordsSearch);
      setMaxFrequency(Math.max(...topWordsSearch.map(item => item?.frequency)));
    }
  }, [topWordsSearch]);

  return (
    <Card 
      sx={{ 
        width: '100%',
        maxWidth: { xs: '100%', sm: 450, md: 400 },
        minWidth: { xs: '100%', sm: 100 },
        borderRadius: 2,
        boxShadow: 3,
        p: { xs: 1, sm: 2 },
        alignItems: 'end',
        height: '100%',
        transition: 'transform 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 6,
        }
      }}
    >
      <CardContent sx={{ p: { xs: 1, sm: 2 } }}>
        <Box 
          display="flex" 
          justifyContent="space-between" 
          alignItems="center" 
          mb={2}
          flexWrap="wrap"
        >
          <Typography 
            variant={isMobile ? "subtitle1" : "h6"} 
            fontWeight={600}
            sx={{ 
              fontSize: { xs: '1rem', sm: '1.1rem', md: '1.25rem' },
              flex: 1
            }}
          >
            Most searched word this week? 😏
          </Typography>
          <Box>
            <Tooltip title="Sort options">
              <IconButton 
                size={isMobile ? "small" : "medium"} 
                onClick={handleSortClick}
              >
                <SortIcon />
              </IconButton>
            </Tooltip>
            <Menu
              anchorEl={sortAnchor}
              open={Boolean(sortAnchor)}
              onClose={handleSortClose}
              transformOrigin={{ horizontal: 'right', vertical: 'top' }}
              anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            >
              <MenuItem onClick={() => handleSort('frequency', 'desc')}>
                Frequency (High to Low)
              </MenuItem>
              <MenuItem onClick={() => handleSort('frequency', 'asc')}>
                Frequency (Low to High)
              </MenuItem>
              <MenuItem onClick={() => handleSort('alphabetical', 'asc')}>
                Alphabetical (A-Z)
              </MenuItem>
              <MenuItem onClick={() => handleSort('alphabetical', 'desc')}>
                Alphabetical (Z-A)
              </MenuItem>
            </Menu>
          </Box>
        </Box>

        <Box sx={{ 
          maxHeight: { xs: '300px', sm: '400px' },
          overflowY: 'auto',
          pr: 1
        }}>
          {sortedWords.map((item, index) => (
            <Box
              key={(item?.word || 1) + index}
              sx={{
                my: 1.5,
                p: { xs: 0.5, sm: 1 },
                borderRadius: 1,
                backgroundColor: 'background.paper',
                '&:hover': {
                  backgroundColor: 'action.hover',
                },
              }}
            >
              <Box 
                display="flex" 
                justifyContent="space-between" 
                alignItems="center" 
                mb={0.5}
              >
                <Typography 
                  fontWeight={500}
                  sx={{ fontSize: { xs: '0.875rem', sm: '1rem' } }}
                >
                  {item?.word}
                </Typography>
                <Tooltip title="Occurrence count">
                  <Box display="flex" alignItems="center">
                    <Typography 
                      variant="body2" 
                      color="primary.main" 
                      fontWeight={500}
                      sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}
                    >
                      {item?.frequency}
                    </Typography>
                    <InfoOutlinedIcon 
                      sx={{ 
                        fontSize: { xs: 14, sm: 16 }, 
                        ml: 0.5, 
                        color: 'text.secondary' 
                      }} 
                    />
                  </Box>
                </Tooltip>
              </Box>
              
              <LinearProgress
                variant="determinate"
                value={((item?.frequency || 1) / maxFrequency) * 100}
                sx={{
                  height: { xs: 6, sm: 9.2 },
                  borderRadius: 1,
                  backgroundColor: 'action.hover',
                  '& .MuiLinearProgress-bar': {
                    backgroundColor: 'primary.main',
                  }
                }}
              />
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};

export default TopWords;