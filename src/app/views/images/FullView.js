import React, { Fragment } from 'react';
import { Container, Box, Grid, CardMedia, Typography, TextField } from '@mui/material';
import InputField from '../../assets/components/InputField';
import SelectField from '../../assets/components/SelectField';
import { useLocation } from 'react-router-dom';



function FullView() {

  
  
  const { pathname } = useLocation();

  const sizeData = [
    {
      id: 1,
      value: 1,
      name: "cm"
    },
    {
      id: 2,
      value: 2,
      name: "inches"
    },
    {
      id: 3,
      value: 3,
      name: "mm"
    },
  ];

  const paperData = [
    {
      id: 1,
      value: 1,
      name: "Art card"
    },
    {
      id: 2,
      value: 2,
      name: "Bux Board"
    },
    {
      id: 3,
      value: 3,
      name: "Matt"
    },
    {
      id: 4,
      value: 4,
      name: "Glossy"
    },
  ];

  const boardType = [
    {
      id: 1,
      value: 1,
      name: "None"
    },
    {
      id: 2,
      value: 2,
      name: "UV"
    },
    {
      id: 3,
      value: 3,
      name: "Simple"
    },
    {
      id: 4,
      value: 4,
      name: "Shine"
    },
  ];
  const boardSize = [
    {
      id: 1,
      value: 1,
      name: 100
    },
    {
      id: 2,
      value: 2,
      name: 120
    },
    {
      id: 3,
      value: 3,
      name: 130
    },
    {
      id: 4,
      value: 4,
      name: 150
    },
  ];

  const paperSize = [
    {
      id: 1,
      value: 1,
      name: 70
    },
    {
      id: 2,
      value: 2,
      name: 80
    },
    {
      id: 3,
      value: 3,
      name: 90
    },
    {
      id: 4,
      value: 4,
      name: 100
    },
    {
      id: 5,
      value: 5,
      name: 110
    },
    {
      id: 6,
      value: 6,
      name: 120
    },
    {
      id: 7,
      value: 7,
      name: 130
    },
    {
      id: 8,
      value: 8,
      name: 140
    },
    {
      id: 9,
      value: 9,
      name: 150
    },
  ];
  const receipttype = [
    {
      id: 1,
      value: 1,
      name: "With numbered"
    },
    {
      id: 2,
      value: 2,
      name: "Without numbered"
    },
    
  ]
  const standard = [
    {
      id: 1,
      value: 1,
      name: "A1"
    },
    {
      id: 2,
      value: 2,
      name: "A2"
    }, 
    {
      id: 3,
      value: 3,
      name: "A3"
    },
    {
      id: 4,
      value: 4,
      name: "A4"
    },
    {
      id: 5,
      value: 5,
      name: "A5"
    },
    {
      id: 6,
      value: 6,
      name: "Standard"
    }
  ];
  const type = [
    {
      id: 1,
      value: 1,
      name: "Lamitaed"
    },
    {
      id: 2,
      value: 2,
      name: "UV"
    }, 
    {
      id: 3,
      value: 3,
      name: "Spot"
    },
    {
      id: 4,
      value: 4,
      name: "Shine"
    },
    {
      id: 5,
      value: 5,
      name: "Plain"
    }
  ];
  const envelopeType = [
    {
      id: 1,
      value: 1,
      name: "With Window"
    },
    {
      id: 2,
      value: 2,
      name: "Without Window"
    },
  ];
  const bindings = [
    {
      id: 1,
      value: 1,
      name: "spiral"
    },
    {
      id: 2,
      value: 2,
      name: "gum"
    },
    {
      id: 3,
      value: 3,
      name: "Stapping"
    }
  ];
  const shapes = [
    {
      id: 1,
      value: 1,
      name: "Triangle"
    },
    {
      id: 2,
      value: 2,
      name: "Square"
    },
    {
      id: 3,
      value: 3,
      name: "Circle"
    },
    {
      id: 4,
      value: 4,
      name: "Polygon"
    },
    {
      id: 5,
      value: 5,
      name: "Hexagon"
    },
    {
      id: 6,
      value: 6,
      name: "Pentagon"
    },
  ];

  return (
    <Box sx={{ py: 4 }}>
      <Container>
        <Grid container rowGap={"40px"}>
          <Grid item md={12}>
            <Box>
              <Grid container sx={{ border: "1px solid #DDDDDD", borderRadius: "4px" }}>
                <Grid item md={12} sx={{ background: "#F5F5F5" }}>
                  <Box sx={{ py: 1, px: 2 }}>
                    <Typography sx={{ fontSize: "14px" }}>Size</Typography>
                  </Box>
                </Grid>
                <Grid item md={12}>
                  <Box sx={{ py: 2, px: 2 }}>
                    <SelectField
                      fullWidth
                      data={sizeData}
                      label={"Size"}
                    />
                  </Box>
                </Grid>
                <Grid item md={12}>
                  <Box sx={{ pb: 2, px: 2 }}>
                    <InputField
                      fullWidth
                      size={"small"}
                      placeholder={"Length"}
                      type={"number"}
                    />
                  </Box>
                </Grid>
                <Grid item md={12}>
                  <Box sx={{ pb: 2, px: 2 }}>
                    <InputField
                      fullWidth
                      size={"small"}
                      placeholder={"Width"}
                      type={"number"}
                    />
                  </Box>
                </Grid>
                {pathname == "/box" && (
                  <Grid item md={12}>
                    <Box sx={{ pb: 2, px: 2 }}>
                      <InputField
                        fullWidth
                        size={"small"}
                        placeholder={"Height"}
                        type={"number"}
                      />
                    </Box>
                  </Grid>
                )}
              </Grid>
            </Box>
          </Grid>
          <Grid item md={12}>
            <Box>
              <Grid container sx={{ border: "1px solid #DDDDDD", borderRadius: "4px" }}>
                {pathname == "/box" ? (
                  (
                    <Fragment>
                      <Grid item md={12}>
                        <Box sx={{ py: 2, px: 2 }}>
                          <SelectField
                            fullWidth
                            data={boardType}
                            label={"Borad Type"}
                          />
                        </Box>
                      </Grid>
                      <Grid item md={12}>
                        <Box sx={{ pb: 2, px: 2 }}>
                          <SelectField
                            fullWidth
                            data={boardSize}
                            label={"Lamination Type"}
                          />
                        </Box>
                      </Grid>
                    </Fragment>
                  )
                ) : (
                  <Fragment>
                    <Grid item md={12} sx={{ background: "#F5F5F5" }}>
                      <Box sx={{ py: 1, px: 2 }}>
                        <Typography sx={{ fontSize: "14px" }}>Paper</Typography>
                      </Box>
                    </Grid>
                    <Grid item md={12}>
                      <Box sx={{ py: 2, px: 2 }}>
                        <SelectField
                          fullWidth
                          data={paperData}
                          label={"Inside Paper"}
                        />
                      </Box>
                    </Grid>
                    <Grid item md={12}>
                      <Box sx={{ pb: 2, px: 2 }}>
                        <SelectField
                          fullWidth
                          data={paperSize}
                          label={"PaperGSM"}
                        />
                      </Box>
                    </Grid>
                    <Grid item md={12}>
                      <Box sx={{ pb: 2, px: 2 }}>
                        <InputField
                          fullWidth
                          type={"number"}
                          placeholder={"Quantity ( 10 to Unlimited )"}
                        />
                      </Box>
                    </Grid>
                    <Grid item md={12}>
                      <Box sx={{ pb: 2, px: 2 }}>
                        <InputField
                          fullWidth
                          type={"string"}
                          placeholder={"Additional Description"}
                        />
                      </Box>
                    </Grid>
                    {(pathname == "/diary" || pathname == "/notepad") && (
                      <Grid item md={12}>
                      <Box sx={{ pb: 2, px: 2 }}>
                        <SelectField
                          fullWidth
                          size={"small"}
                          label={"Binding Type"}
                          data={bindings}
                        />
                      </Box>
                    </Grid>
                    )} 
                    {(pathname == "/notepad" || pathname == "/register" || pathname == "/diary") && (
                      <Fragment>
                        <Grid item md={12}>
                          <Box sx={{ pb: 2, px: 2 }}>
                            <SelectField
                              fullWidth
                              size={"small"}
                              label={"Outer Paper"}
                              data={paperData}
                            />
                          </Box>
                        </Grid>
                        <Grid item md={12}>
                          <Box sx={{ pb: 2, px: 2 }}>
                            <SelectField
                              fullWidth
                              size={"small"}
                              label={"Outer Paper GSM"}
                              data={paperSize}
                            />
                          </Box>
                        </Grid>
                        <Grid item md={12}>
                          <Box sx={{ pb: 2, px: 2 }}>
                            <InputField
                              fullWidth
                              size={"small"}
                              placeholder={"No. of Pages"}
                            />
                          </Box>
                        </Grid>
                      </Fragment>
                    )}
                    {(pathname == "/dangles" || pathname == "/flags" || pathname == "/stickers" ||
                      pathname == "/labels" || pathname == "/tags") && (
                        <Fragment>
                          <Grid item md={12}>
                            <Box sx={{ pb: 2, px: 2 }}>
                              <SelectField
                                fullWidth
                                size={"small"}
                                label={"Shapes"}
                                data={shapes}
                              />
                            </Box>
                          </Grid>
                          <Grid item md={12}>
                            <Box sx={{ pb: 2, px: 2 }}>
                              <InputField
                                fullWidth
                                size={"small"}
                                placeholder={"Quantity"}
                              />
                            </Box>
                          </Grid>
                        </Fragment>
                      )}
                    {pathname == "/booklet" && (
                      <Grid item md={12}>
                        <Box sx={{ pb: 2, px: 2 }}>
                          <SelectField
                            fullWidth
                            data={boardType}
                            label={"Lamination Type"}
                          />
                        </Box>
                      </Grid>
                    )}
                    {pathname == "/receipts" && (
                      <Grid item md={12}>
                        <Box sx={{ pb: 2, px: 2 }}>
                          <SelectField
                            fullWidth
                            data={receipttype}
                            label={"Numbered"}
                          />
                        </Box>
                      </Grid>
                    )}
                   
                    {pathname == "/envelopes" && (
                      <Grid item md={12}>
                        <Box sx={{ pb: 2, px: 2 }}>
                          <SelectField
                            fullWidth
                            size={"small"}
                            label={"Window Type"}
                            data={envelopeType}
                          />
                        </Box>
                      </Grid>
                    )}
                    {(pathname == "/flyers" || pathname == "/folders") && (
                      <Grid item md={12}>
                        <Box sx={{ pb: 2, px: 2 }}>
                          <InputField
                            fullWidth
                            size={"small"}
                            placeholder={"No. of Flaps (Range 1 to 15)"}
                            type={"number"}
                          />
                        </Box>
                      </Grid>
                    )}
                    {(pathname == "/files" || pathname == "/folders") && (
                      <Grid item md={12}>
                        <Box sx={{ pb: 2, px: 2 }}>
                          <InputField
                            fullWidth
                            size={"small"}
                            placeholder={"No. of Folds (Range 1 to 15)"}
                            type={"number"}
                          />
                        </Box>
                      </Grid>
                    )}
                    {(pathname == "/posters" || pathname == "/letterheads") && (
                      <Grid item md={12}>
                      <Box sx={{ pb: 2, px: 2 }}>
                        <SelectField
                          fullWidth
                          size={"small"}
                          label={"Page Standard"}
                          data={standard}
                        />
                      </Box>
                    </Grid>
                    )}
                    {(pathname == "/visiting" || pathname == "/letterheads" || pathname == "/tags" || pathname == "/certificate") && (
                      <Grid item md={12}>
                      <Box sx={{ pb: 2, px: 2 }}>
                        <SelectField
                          fullWidth
                          size={"small"}
                          label={"Type"}
                          data={type}
                        />
                      </Box>
                    </Grid>
                    )}
                  </Fragment>
                )}
              </Grid>
            </Box>
          </Grid>
          <Grid item md={12}>
            <Box>
              <Grid container>
                <Grid item md={12}>
                  <Box>
                    <Typography sx={{ fontSize: "14px", fontWeight: 600 }}>Upload design file</Typography>
                  </Box>
                </Grid>
                <Grid item md={12}>
                  <Box>
                    <TextField
                      fullWidth
                      size="small"
                      type='file'
                    />
                  </Box>
                </Grid>
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}

export default FullView