import React, { useState, useEffect } from 'react';
import { Input, Card, Row, Col, Typography, Spin, Empty, Tabs, Button, Badge, Tooltip } from 'antd';
import { SearchOutlined, ClockCircleOutlined, FireOutlined, StarOutlined, EyeOutlined } from '@ant-design/icons';
import axios from 'axios';
import styled from '@emotion/styled';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { mockManga } from '../data/mockManga';
import { Manga } from '../types/manga';
import MangaSlideshow from '../components/MangaSlideshow';

const { Title, Text } = Typography;

const Container = styled.div`
  min-height: 100vh;
  background: #1a1a1a;
  color: #ffffff;
  padding: 24px;
`;

const FeaturedSection = styled.div`
  padding: 32px;
  background: linear-gradient(to bottom, #2a2a2a, #1a1a1a);
  margin-bottom: 32px;
`;

const SearchBar = styled(Input)`
  margin-bottom: 32px;
  width: 100%;
  max-width: 800px;
  border-radius: 12px;
  background: #2a2a2a;
  border: 1px solid #3a3a3a;
  color: #ffffff;
  font-size: 1.1em;
  padding: 12px;
  transition: all 0.3s ease;

  &:hover, &:focus {
    border-color: #4a4a4a;
    box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.1);
  }

  .ant-input {
    background: transparent;
    color: #ffffff;
  }

  .anticon {
    color: #666;
  }
`;

const MangaCard = styled(Card)`
  background: #2a2a2a;
  border: none;
  border-radius: 8px;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  height: 100%;

  .ant-card-meta-title {
    color: #ffffff;
    font-size: 1.1em;
    margin-bottom: 4px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .ant-card-meta-description {
    color: #999;
  }

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
  }

  .chapter-info {
    margin-top: 8px;
    padding-top: 8px;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .update-time {
    font-size: 0.9em;
    color: #666;
  }

  .views {
    display: flex;
    align-items: center;
    gap: 4px;
    color: #666;
    font-size: 0.9em;
  }

  .badge {
    position: absolute;
    top: 8px;
    right: 8px;
    z-index: 1;
  }
`;

const CategorySection = styled.div`
  margin-bottom: 48px;

  .ant-typography {
    color: #ffffff;
    margin-bottom: 24px;
  }
`;

const MangaCover = styled.img`
  width: 100%;
  height: 280px;
  object-fit: cover;
  transition: transform 0.3s ease;

  ${MangaCard}:hover & {
    transform: scale(1.05);
  }
`;

interface Manga {
  id: number;
  title: string;
  description: string;
  cover_image: string;
  rating: number;
  chapters_count: number;
  latest_chapter?: number;
  updated_at?: string;
  views?: number;
  is_new?: boolean;
  is_hot?: boolean;
}

dayjs.extend(relativeTime);

const Header = styled.div`
  background: rgba(26, 26, 26, 0.98);
  padding: 16px 32px;
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(8px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

const ContentSection = styled.div`
  padding: 0 32px 32px;
`;

const MangaPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Manga[]>([]);
  const [popularManga, setPopularManga] = useState<Manga[]>(mockManga);
  const [bestRatedManga, setBestRatedManga] = useState<Manga[]>(mockManga.filter(m => m.rating >= 4.8));
  const [newManga, setNewManga] = useState<Manga[]>(mockManga.filter(m => m.is_new));
  const [loading, setLoading] = useState(false);
  const newMangas = newManga.slice(0, 5);

  useEffect(() => {
    fetchMangaData();
  }, []);

  const fetchMangaData = async () => {
    try {
      // In a real application, these would be API calls
      setPopularManga(mockManga);
      setBestRatedManga(mockManga.filter(m => m.rating >= 4.8));
      setNewManga(mockManga.filter(m => m.is_new));
    } catch (error) {
      console.error('Error fetching manga data:', error);
    }
  };

  const handleSearch = async (value: string) => {
    if (!value.trim()) {
      setSearchResults([]);
      return;
    }

    setLoading(true);
    try {
      // Simulate API search with mock data
      const results = mockManga.filter(manga =>
        manga.title.toLowerCase().includes(value.toLowerCase()) ||
        manga.description.toLowerCase().includes(value.toLowerCase())
      );
      setSearchResults(results);
    } catch (error) {
      console.error('Error searching manga:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderMangaList = (mangas: Manga[]) => {
    if (!mangas.length) return (
      <Empty
        description={<span style={{ color: '#999' }}>No manga found</span>}
        image={Empty.PRESENTED_IMAGE_SIMPLE}
      />
    );

    return (
      <Row gutter={[16, 16]}>
        {mangas.map((manga) => (
          <Col xs={12} sm={8} md={6} lg={4} key={manga.id}>
            <MangaCard
              hoverable
              cover={<MangaCover alt={manga.title} src={manga.cover_image} />}
            >
              <Card.Meta
                title={manga.title}
                description={
                  <>
                    <Text style={{ fontSize: '0.9em', color: '#999' }}>
                      {manga.chapters_count} Chapters
                    </Text>
                    <div className="chapter-info">
                      <Text style={{ color: '#4a9eff', display: 'block', marginBottom: '4px' }}>
                        Chapter {manga.latest_chapter || manga.chapters_count}
                      </Text>
                      <Text className="update-time">
                        {manga.updated_at ? dayjs(manga.updated_at).fromNow() : 'Recently updated'}
                      </Text>
                    </div>
                  </>
                }
              />
            </MangaCard>
          </Col>
        ))}
      </Row>
    );
  };

  const items = [
    {
      key: 'updates',
      label: (
        <span>
          <ClockCircleOutlined /> Updates
        </span>
      ),
      children: renderMangaList(popularManga)
    },
    {
      key: 'popular',
      label: (
        <span>
          <FireOutlined /> Popular
        </span>
      ),
      children: renderMangaList(bestRatedManga)
    },
    {
      key: 'new',
      label: (
        <span>
          <StarOutlined /> New
        </span>
      ),
      children: renderMangaList(newManga)
    }
  ];

  return (
    <Container>
      <FeaturedSection>
        {newMangas.length > 0 && <MangaSlideshow mangas={newMangas} />}
      </FeaturedSection>
      <Header>
        <Title level={2} style={{ fontSize: '2em', margin: 0, textAlign: 'left' }}>
          EnviManga
        </Title>
      </Header>
      
      <FeaturedSection>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '32px' }}>
          <SearchBar
            size="large"
            placeholder="Discover your next favorite manga on EnviManga..."
            prefix={<SearchOutlined style={{ fontSize: '1.2em' }} />}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              handleSearch(e.target.value);
            }}
            value={searchQuery}
          />
        </div>

        {!searchQuery && (
          <Row gutter={[24, 24]}>
            {popularManga.slice(0, 3).map((manga) => (
              <Col span={8} key={manga.id}>
                <MangaCard
                  hoverable
                  cover={
                    <div style={{ position: 'relative' }}>
                      <MangaCover alt={manga.title} src={manga.cover_image} style={{ height: '400px' }} />
                      {manga.is_hot && (
                        <Badge.Ribbon text="HOT" color="#ff4d4f" className="badge" />
                      )}
                      {manga.is_new && (
                        <Badge.Ribbon text="NEW" color="#52c41a" className="badge" />
                      )}
                    </div>
                  }
                >
                  <Card.Meta
                    title={manga.title}
                    description={
                      <>
                        <Text style={{ fontSize: '0.9em', color: '#999' }}>
                          {manga.chapters_count} Chapters
                        </Text>
                        <div className="chapter-info">
                          <div>
                            <Text style={{ color: '#4a9eff', display: 'block', marginBottom: '4px' }}>
                              Chapter {manga.latest_chapter || manga.chapters_count}
                            </Text>
                            <Text className="update-time">
                              {manga.updated_at ? dayjs(manga.updated_at).fromNow() : 'Recently updated'}
                            </Text>
                          </div>
                          <Tooltip title="Views">
                            <div className="views">
                              <EyeOutlined />
                              <span>{manga.views?.toLocaleString() || '0'}</span>
                            </div>
                          </Tooltip>
                        </div>
                      </>
                    }
                  />
                </MangaCard>
              </Col>
            ))}
          </Row>
        )}
      </FeaturedSection>
      
      <ContentSection>

      {loading && (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '48px' }}>
          <Spin size="large" />
        </div>
      )}

      {searchQuery && (
        <CategorySection>
          <Title level={3} style={{ fontSize: '2em' }}>Search Results</Title>
          {renderMangaList(searchResults)}
        </CategorySection>
      )}

      {!searchQuery && (
        <Tabs
          items={items}
          size="large"
          style={{
            marginTop: '24px',
            '& .antTabsNav': {
              marginBottom: '24px'
            },
            '& .antTabsTab': {
              fontSize: '1.1em',
              padding: '12px 24px'
            }
          }}
        />
      )}
      </ContentSection>
    </Container>
  );
};

export default MangaPage;