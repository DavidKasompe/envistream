import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button, Typography, Tag, Space } from 'antd';
import { LeftOutlined, RightOutlined, ReadOutlined } from '@ant-design/icons';
import styled from '@emotion/styled';
import { Manga } from '../types/manga';
import { useNavigate } from 'react-router-dom';

const { Title, Text } = Typography;

const SlideshowContainer = styled.div`
  position: relative;
  width: 100%;
  height: 400px;
  margin-bottom: 32px;
  border-radius: 16px;
  overflow: hidden;
`;

const Slide = styled(motion.div)`
  position: absolute;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: flex-end;
`;

const SlideImage = styled.div<{ image: string }>`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url(${props => props.image});
  background-size: cover;
  background-position: center;
  transform: scale(1.05);
  transition: transform 0.5s ease-out;
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 70%;
    background: linear-gradient(to top, rgba(0,0,0,0.9), transparent);
  }
`;

const SlideContent = styled.div`
  position: relative;
  z-index: 1;
  padding: 32px;
  width: 100%;
  color: white;
  cursor: pointer;

  .manga-type {
    margin-bottom: 16px;
    .ant-tag {
      font-size: 1rem;
      padding: 4px 12px;
      border-radius: 16px;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
  }

  .manga-info {
    margin-top: 16px;
    font-size: 0.9rem;
    color: rgba(255, 255, 255, 0.7);
  }

  .action-buttons {
    margin-top: 24px;
  }
`;

const NavigationButton = styled(Button)`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
  background: rgba(0, 0, 0, 0.5);
  border: none;
  color: white;
  font-size: 24px;
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(0, 0, 0, 0.8);
    color: white;
  }

  &.prev {
    left: 16px;
  }

  &.next {
    right: 16px;
  }
`;

const Dots = styled.div`
  position: absolute;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
  z-index: 2;
`;

const Dot = styled.div<{ active: boolean }>`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${props => props.active ? 'white' : 'rgba(255, 255, 255, 0.5)'};
  cursor: pointer;
  transition: all 0.3s ease;
`;

interface MangaSlideshowProps {
  mangas: Manga[];
}

const MangaSlideshow: React.FC<MangaSlideshowProps> = ({ mangas }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    const startAutoPlay = () => {
      if (interval) clearInterval(interval);
      interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % mangas.length);
      }, 5000);
    };

    if (isAutoPlaying) {
      startAutoPlay();
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isAutoPlaying, mangas.length, currentIndex]);

  const handlePrevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + mangas.length) % mangas.length);
    setIsAutoPlaying(false);
  };

  const handleNextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % mangas.length);
    setIsAutoPlaying(false);
  };

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  const handleMangaClick = () => {
    navigate(`/manga/${mangas[currentIndex].id}`);
  };

  const handleReadNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/manga/${mangas[currentIndex].id}/read/1`);
  };

  return (
    <SlideshowContainer
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      <AnimatePresence mode="wait">
        <Slide
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        >
          <SlideImage image={mangas[currentIndex].cover_image} />
          <SlideContent onClick={handleMangaClick}>
            <div className="manga-type">
              <Tag color="blue">{mangas[currentIndex].type}</Tag>
              {mangas[currentIndex].status && (
                <Tag color="green">{mangas[currentIndex].status}</Tag>
              )}
            </div>
            <Title level={2} style={{ color: 'white', margin: 0 }}>
              {mangas[currentIndex].title}
            </Title>
            <Text style={{ color: 'rgba(255, 255, 255, 0.8)', display: 'block', marginTop: '8px' }}>
              {mangas[currentIndex].description}
            </Text>
            <div className="manga-info">
              <Space size={16}>
                <span>Chapters: {mangas[currentIndex].chapters_count || 'Ongoing'}</span>
                <span>Rating: {mangas[currentIndex].rating || 'N/A'}</span>
                <span>Views: {mangas[currentIndex].views?.toLocaleString() || 0}</span>
              </Space>
            </div>
            <div className="action-buttons">
              <Button 
                type="primary" 
                icon={<ReadOutlined />}
                onClick={handleReadNow}
                size="large"
              >
                Read Now
              </Button>
            </div>
          </SlideContent>
        </Slide>
      </AnimatePresence>

      <NavigationButton className="prev" onClick={handlePrevSlide}>
        <LeftOutlined />
      </NavigationButton>
      <NavigationButton className="next" onClick={handleNextSlide}>
        <RightOutlined />
      </NavigationButton>

      <Dots>
        {mangas.map((_, index) => (
          <Dot
            key={index}
            active={index === currentIndex}
            onClick={() => handleDotClick(index)}
          />
        ))}
      </Dots>
    </SlideshowContainer>
  );
};

export default MangaSlideshow;