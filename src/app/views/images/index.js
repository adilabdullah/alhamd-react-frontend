import React from 'react';
import { Container, Box, Grid, CardMedia, Typography } from '@mui/material';
import Images from '../../assets/images';
import { useNavigate } from 'react-router-dom';

function ImagesView() {

  const navigate = useNavigate()

  const data = [
    {
      image: Images.flyers,
      name: "Flyers/Leaflets",
      path: "flyers"
    },
    {
      image: Images.poster,
      name: "Poster/Broucher",
      path: "posters"
    },
    {
      image: Images.envelope,
      name: "Envelopes",
      path: "envelopes"
    },
    {
      image: Images.visiting,
      name: "Visiting/Bussines Card",
      path: "visiting"
    },
    {
      image: Images.dangles,
      name: "Dangles",
      path: "dangles"
    },
    {
      image: Images.files,
      name: "Office files",
      path: "files"
    },
    {
      image: Images.folders,
      name: "Folders",
      path: "folders"
    },
    {
      image: Images.dairies,
      name: "Dairy",
      path: "diary"
    },
    {
      image: Images.notepad,
      name: "Notepad",
      path: "notepad"
    },
    {
      image: Images.letters,
      name: "Letter Head",
      path: "letterheads"
    },
    {
      image: Images.promotionalSticker,
      name: "Promotional Stickers",
      path: "stickers"
    },
    {
      image: Images.flags,
      name: "Flags",
      path: "flags"
    },
    {
      image: Images.box,
      name: "Box",
      path: "box"
    },
    {
      image: Images.booklet,
      name: "Catalogue/Booklet",
      path: "booklet"
    },
    {
      image: Images.labels,
      name: "Labels",
      path: "labels"
    },
    {
      image: Images.promotinalItem,
      name: "Promotional Items",
      path: "promotionalItems"
    },
    {
      image: Images.tags,
      name: "Tags",
      path: "tags"
    },
    {
      image: Images.certificate,
      name: "Certificate",
      path: "certificate"
    },
    {
      image: Images.receipt,
      name: "Slip/Receipt",
      path: "receipts"
    },
    {
      image: Images.register,
      name: "Post Card/Register",
      path: "register"
    },
    {
      image: Images.textbooks,
      name: "Text Books",
      path: "textbooks"
    },
    {
      image: Images.labelledstickers,
      name: "Labelled Stickers",
      path: "labelledstickers"
    },
    {
      image: Images.greetingcards,
      name: "Greeting Cards",
      path: "greetingcards"
    },
    {
      image: Images.paperbags,
      name: "Paper Bags",
      path: "paperbags"
    },
    {
      image: Images.giftboxes,
      name: "Gift Boxes",
      path: "giftboxes"
    },
    {
      image: Images.magazine,
      name: "Magazine",
      path: "magazine"
    },
    {
      image: Images.packagedbox,
      name: "Packaged Box",
      path: "packagedbox"
    },
    {
      image: Images.calenders,
      name: "Calendars",
      path: "calendars"
    },
    {
      image: Images.buntings,
      name: "Bunting",
      path: "bunting"
    },
    {
      image: Images.cartons,
      name: "Cartons",
      path: "cartons"
    },
    {
      image: Images.wobbler,
      name: "Wobbler",
      path: "wobbler"
    },
    {
      image: Images.journalregister,
      name: "Journal Register",
      path: "journalregister"
    }

  ]

  return (
    <Box sx={{ py: 2 }}>
      <Container>
        <Grid container spacing={2}>
          {data.map((item, ind) => (
            <Grid key={ind} item md={3}>
              <Box
                sx={{
                  border: "1px solid gray",
                  ":hover": {
                    border: "1px solid black",
                    cursor: "pointer"
                  }
                }}
                onClick={() => navigate(`/${item.path}`)}
              >
                <CardMedia component={"img"} src={item.image} sx={{ width: "100%", height: "150px", objectFit: "cover" }} />
                <Typography textAlign={"center"}>{item.name}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  )
}

export default ImagesView;