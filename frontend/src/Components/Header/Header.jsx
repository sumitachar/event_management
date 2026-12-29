import { Fragment, useEffect, useState } from 'react';
import company_logo from '../../Assets/logo1.png';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { useLocation } from 'react-router-dom';
import { styled } from '@mui/system';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import Grid from '@mui/material/Grid';

import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
  Transition,
} from '@headlessui/react'
import { Bars3Icon, BellIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { Box, Button, IconButton, InputAdornment, Modal, TextField, ThemeProvider, Typography, createTheme } from '@mui/material';
import { clearState, loginUser, signUpUser } from '../../Redux/userReducer';

const theme = createTheme({
  palette: {
    primary: {
      main: '#000000', // Customize the primary color
    },
    secondary: {
      main: '#dc004e', // Customize the secondary color
    },
    error: {
      main: '#d32f2f',
    },
    info: {
      main: '#0288d1',
    },
    success: {
      main: '#388e3c',
    },
    warning: {
      main: '#fbc02d',
    },
  },
});

const CustomModal = styled(Modal)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: "#79797980"
}));

const style = {
  '& .MuiTextField-root': { m: 1, },
  display: "flex",
  justifyContent: "center",
  flexDirection: "column",
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: " 50%",
  bgcolor: '#ffffff52',
  borderRadius: "4px",
  // border: '2px solid #000',
  boxShadow: 24,
  backdropFilter: "blur(10px)",
  p: 4,
};

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function Header() {
  const dispatch = useDispatch();
  const [signUpButton, setSignUpButton] = useState(false)
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [navigation, setNavigation] = useState([
    { name: 'Home', href: '/', current: true },
    { name: 'About', href: '/about', current: false },
    { name: 'Our Services', href: '/service', current: false },
    { name: 'Portfolio', href: '/portfolio', current: false },
    { name: 'Contact Us', href: '/contact', current: false },
  ])
  const [signUpDetails, setSignUpDetails] = useState({
    username: "",
    email: "",
    password: "",
    image: null,
  });
  const [loginDetails, setLoginDetails] = useState({ email: "", password: "" })
  const [loginError, setLoginError] = useState("")
  const [activeLogin, setActiveLogin] = useState(false)
  const [errors, setErrors] = useState({
    username: '',
    email: '',
    password: '',
  });
  const signUpStatus = useSelector((state) => state.user.signUpStatus);
  const loginStatus = useSelector((state) => state.user.loginStatus);
  const error = useSelector((state) => state.user.error);
  const user = useSelector((state) => state.user.user);



  useEffect(() => {
    const token = localStorage.getItem('token');

    if (signUpStatus === 'succeeded') {
      // alert('Sign-up successful');
      setSignUpButton(false);
      dispatch(clearState());
    }
    if (loginStatus === 'succeeded') {
      // alert('Login successful');
      setActiveLogin(true)
      handleClose();
      dispatch(clearState());
      setLoginError("")

      window.location.reload();
    }
    if (token && user) {
      setActiveLogin(true)
    }
    if (error) {
      console.log("Login error:", error); // Log the error to check its structure
      setLoginError(typeof error === 'string' ? error : JSON.stringify(error));
    }
  }, [signUpStatus, loginStatus, error, user, dispatch]);

  useEffect(() => {
    let tempErrors = { username: '', email: '', password: '' };
    setErrors(tempErrors);
  }, [signUpButton])


  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  useEffect(() => {
    const fullURL = `${window.location.origin}${location.pathname}`;
    const pathSegment = fullURL.split('/')[3];
    console.log("fullURL", fullURL, pathSegment)
    const ActiveNavigation = navigation.map((item) => {
      if (item.href === `/${pathSegment}`) {
        return { name: item.name, href: item.href, current: true };
      } else {
        return { name: item.name, href: item.href, current: false };
      }
    });
    setNavigation(ActiveNavigation);
  }, [location]);

  const validate = () => {
    let tempErrors = { username: '', email: '', password: '' };
    let isValid = true;

    if (!signUpDetails.username) {
      tempErrors.username = 'Name is required';
      isValid = false;
    }

    if (!signUpDetails.email) {
      tempErrors.email = 'Email is required';
      isValid = false;
    } else if ((!/\S+@\S+\.\S+/.test(signUpDetails.email))) {
      tempErrors.email = 'Email is not valid';
      isValid = false;
    }

    if (!signUpDetails.password) {
      tempErrors.password = 'Password is required';
      isValid = false;
    } else if (signUpDetails.password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters';
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginDetails.email && loginDetails.password) {
      dispatch(loginUser(loginDetails));
    } else {
      setLoginError("Please fill in all details");
    }
  };

  const handleSignUpChange = (e) => {
    const { name, value, files } = e.target;

    setSignUpDetails((prevDetails) => ({
      ...prevDetails,
      [name]: name === "image" ? files[0] : value, // Properly update file or text fields
    }));
  };


  const handleSubmit = async (event) => {
    event.preventDefault();
    if (validate()) {
      const formData = new FormData();
      formData.append('username', signUpDetails.username);
      formData.append('email', signUpDetails.email);
      formData.append('password', signUpDetails.password);
      if (signUpDetails.image) {
        formData.append('image', signUpDetails.image);
      }
      // dispatch(signUpUser(formData));
      console.log("signUpDetails", signUpDetails)
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setActiveLogin(false)
    dispatch(clearState());
  };

  // if (!user) {
  //   return <div>Loading...</div>;
  // }


  return (
    <>
      <Disclosure as="nav" className="bg-orange-50 sticky top-0 z-50">
        {({ open }) => (
          <>
            <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
              <div className="relative flex h-16 items-center justify-between">
                { /* Mobile menu button */}
                <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
                  <DisclosureButton className="relative inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-900 hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">
                    <span className="absolute -inset-0.5 " />
                    <span className="sr-only">Open main menu</span>
                    {open ? (
                      <XMarkIcon className="block h-6 w-6 " aria-hidden="true" />
                    ) : (
                      <Bars3Icon className="block h-6 w-6 text-gray-700" aria-hidden="true" />
                    )}
                  </DisclosureButton>
                </div>
                <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
                  {/* Logo portion */}
                  <div className="flex min-w-20 object-cover items-center">
                    <img
                      className="h-10 w-full object-cover"
                      src={company_logo}
                      alt="Samsidhhi"
                    />
                  </div>

                  {/* Subject Items */}
                  <div className="hidden sm:ml-6 sm:block">
                    <div className="flex space-x-4">
                      {navigation.map((item) => (
                        <a
                          key={item.name}
                          href={item.href}
                          className={classNames(
                            item.current ? 'bg-gray-900 text-white' : 'text-slate-950 hover:bg-gray-700 hover:text-white',
                            'rounded-md px-3 py-2 text-sm font-medium'
                          )}
                          aria-current={item.current ? 'page' : undefined}
                        >
                          {item.name}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
                  {/* Notification Button */}
                  <button
                    type="button"
                    className="relative flex items-center justify-center rounded-full bg-gray-800 p-1 text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800 h-8 w-8"
                  >
                    <span className="sr-only">View notifications</span>
                    <BellIcon className="h-6 w-6" aria-hidden="true" />
                  </button>

                  {/* Profile Dropdown */}
                  <Menu as="div" className="relative ml-3">
                    <div>
                      <MenuButton
                        className="relative flex items-center justify-center rounded-full bg-gray-800 focus:outline-none focus:ring-1 focus:ring-white focus:ring-offset-1 focus:ring-offset-gray-800 h-8 w-8"
                      >
                        <span className="sr-only">Open user menu</span>
                        {activeLogin && user?.image ? (
                          <img
                            src={`http://localhost:4001/${user?.image}`}
                            alt="Profile"
                            className="h-full w-full rounded-full object-cover"
                          />
                        ) : (
                          <AccountCircleIcon style={{ fontSize: '1.9rem' }} className="text-gray-200 hover:text-white" />
                        )}
                      </MenuButton>
                    </div>
                    <Transition
                      as={Fragment}
                      enter="transition ease-out duration-100"
                      enterFrom="transform opacity-0 scale-95"
                      enterTo="transform opacity-100 scale-100"
                      leave="transition ease-in duration-75"
                      leaveFrom="transform opacity-100 scale-100"
                      leaveTo="transform opacity-0 scale-95"
                    >
                      <MenuItems className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                        {activeLogin ? (
                          <>
                            <MenuItem>
                              {({ focus }) => (
                                <a
                                  href="#"
                                  className={classNames(
                                    focus ? 'bg-gray-100' : '',
                                    'block px-4 py-2 text-sm text-gray-700'
                                  )}
                                >
                                  Your Profile
                                </a>
                              )}
                            </MenuItem>
                            <MenuItem>
                              {({ active }) => (
                                <a
                                  href="#"
                                  className={classNames(
                                    active ? 'bg-gray-100' : '',
                                    'block px-4 py-2 text-sm text-gray-700'
                                  )}
                                  onClick={() => {
                                    setActiveLogin(false);
                                    handleLogout();
                                  }}
                                >
                                  LogOut
                                </a>
                              )}
                            </MenuItem>
                          </>
                        ) : (
                          <MenuItem>
                            {({ active }) => (
                              <a
                                href="#"
                                className={classNames(
                                  active ? 'bg-gray-100' : '',
                                  'block px-4 py-2 text-sm text-gray-700'
                                )}
                                onClick={handleOpen}
                              >
                                Login
                              </a>
                            )}
                          </MenuItem>
                        )}
                      </MenuItems>
                    </Transition>
                  </Menu>
                </div>

              </div>
            </div>

            <DisclosurePanel className="sm:hidden">
              <div className="space-y-1 px-2 pt-2 pb-3">
                {navigation.map((item) => (
                  <DisclosureButton
                    key={item.name}
                    as="a"
                    href={item.href}
                    className={classNames(
                      item.current ? 'bg-gray-900 text-white' : 'text-slate-950 hover:bg-gray-700 hover:text-white',
                      'block rounded-md px-3 py-2 text-base font-medium'
                    )}
                    aria-current={item.current ? 'page' : undefined}
                  >
                    {item.name}
                  </DisclosureButton>
                ))}
              </div>
            </DisclosurePanel>
          </>
        )}
      </Disclosure>

      <ThemeProvider theme={theme}>
        <CustomModal
          open={open}
          onClose={handleClose}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box
            sx={{
              width: { xs: "90%", sm: "400px" },
              margin: "auto",
              padding: 4,
              bgcolor: "background.paper",
              borderRadius: 3,
              boxShadow: 24,
            }}
          >
            {signUpButton ? (
              <Fragment>
                <Typography
                  variant="h5"
                  sx={{
                    textAlign: "center",
                    fontWeight: "bold",
                    mb: 2,
                    color: "primary.main",
                  }}
                >
                  Create Your Account
                </Typography>
                <Grid container spacing={2}>
                  {/* Name Field */}
                  <Grid item xs={12}>
                    <TextField
                      error={Boolean(errors.name)}
                      required
                      helperText={errors.name}
                      fullWidth
                      label="Name"
                      type="text"
                      variant="outlined"
                      value={signUpDetails.username}
                      onChange={(event) =>
                        setSignUpDetails((prevSignUpDetails) => ({
                          ...prevSignUpDetails,
                          username: event.target.value,
                        }))
                      }
                    />
                  </Grid>
                  {/* Email Field */}
                  <Grid item xs={12}>
                    <TextField
                      error={Boolean(errors.email)}
                      required
                      helperText={errors.email}
                      fullWidth
                      label="Email"
                      type="email"
                      variant="outlined"
                      value={signUpDetails.email}
                      onChange={(event) =>
                        setSignUpDetails((prevSignUpDetails) => ({
                          ...prevSignUpDetails,
                          email: event.target.value,
                        }))
                      }
                    />
                  </Grid>
                  {/* Password Field */}
                  <Grid item xs={12}>
                    <TextField
                      error={Boolean(errors.password)}
                      required
                      helperText={errors.password}
                      fullWidth
                      label="Password"
                      type={showPassword ? "text" : "password"}
                      variant="outlined"
                      value={signUpDetails.password}
                      onChange={(event) =>
                        setSignUpDetails((prevSignUpDetails) => ({
                          ...prevSignUpDetails,
                          password: event.target.value,
                        }))
                      }
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              aria-label="toggle password visibility"
                              onClick={handleClickShowPassword}
                              onMouseDown={handleMouseDownPassword}
                            >
                              {showPassword ? <Visibility /> : <VisibilityOff />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>
                  {/* Image Upload */}
                  <Grid item xs={12}>
                    <Button
                      variant="outlined"
                      component="label"
                      fullWidth
                      sx={{
                        border: "2px dashed",
                        padding: 2,
                        color: "text.secondary",
                        "&:hover": { borderColor: "primary.main" },
                      }}
                    >
                      {signUpDetails.image ? signUpDetails.image.name : "Upload Profile Picture"}
                      <input
                        name="image"
                        type="file"
                        hidden
                        accept="image/*"
                        onChange={handleSignUpChange} // Handle file input changes
                      />
                    </Button>

                  </Grid>
                  {/* Submit Button */}
                  <Grid item xs={12}>
                    <Button
                      variant="contained"
                      fullWidth
                      sx={{
                        py: 1.5,
                        bgcolor: "primary.main",
                        "&:hover": { bgcolor: "primary.dark" },
                      }}
                      onClick={handleSubmit}
                    >
                      Sign Up
                    </Button>
                  </Grid>
                </Grid>
                <Typography
                  sx={{
                    textAlign: "center",
                    mt: 2,
                    fontSize: 14,
                  }}
                >
                  Already have an account?{" "}
                  <Button
                    onClick={() => setSignUpButton(false)}
                    sx={{
                      textTransform: "none",
                      color: "primary.main",
                      fontWeight: "bold",
                    }}
                  >
                    Login here
                  </Button>
                </Typography>
              </Fragment>
            ) : (
              <Fragment>
                <Typography
                  variant="h5"
                  sx={{
                    textAlign: "center",
                    fontWeight: "bold",
                    mb: 2,
                    color: "primary.main",
                  }}
                >
                  Login to Your Account
                </Typography>
                <Grid container spacing={2}>
                  {/* Email Field */}
                  <Grid item xs={12}>
                    <TextField
                      error={Boolean(loginError)}
                      required
                      fullWidth
                      label="Email"
                      type="email"
                      variant="outlined"
                      value={loginDetails.email}
                      onChange={(event) =>
                        setLoginDetails((prevLoginDetails) => ({
                          ...prevLoginDetails,
                          email: event.target.value,
                        }))
                      }
                    />
                  </Grid>
                  {/* Password Field */}
                  <Grid item xs={12}>
                    <TextField
                      error={Boolean(loginError)}
                      required
                      fullWidth
                      label="Password"
                      type={showPassword ? "text" : "password"}
                      variant="outlined"
                      value={loginDetails.password}
                      onChange={(event) =>
                        setLoginDetails((prevLoginDetails) => ({
                          ...prevLoginDetails,
                          password: event.target.value,
                        }))
                      }
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              aria-label="toggle password visibility"
                              onClick={handleClickShowPassword}
                              onMouseDown={handleMouseDownPassword}
                            >
                              {showPassword ? <Visibility /> : <VisibilityOff />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>
                  {/* Login Button */}
                  <Grid item xs={12}>
                    <Button
                      variant="contained"
                      fullWidth
                      sx={{
                        py: 1.5,
                        bgcolor: "primary.main",
                        "&:hover": { bgcolor: "primary.dark" },
                      }}
                      onClick={handleLogin}
                    >
                      Login
                    </Button>
                  </Grid>
                </Grid>
                <Typography
                  sx={{
                    textAlign: "center",
                    mt: 2,
                    fontSize: 14,
                  }}
                >
                  Don't have an account?{" "}
                  <Button
                    onClick={() => setSignUpButton(true)}
                    sx={{
                      textTransform: "none",
                      color: "primary.main",
                      fontWeight: "bold",
                    }}
                  >
                    Sign Up here
                  </Button>
                </Typography>
              </Fragment>
            )}
          </Box>
        </CustomModal>
      </ThemeProvider>

    </>
  )
}
