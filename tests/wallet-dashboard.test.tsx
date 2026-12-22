import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import WalletDashboard from "@/components/wallet/wallet-dashboard";

const walletMocks = vi.hoisted(() => ({
  isConnected: vi.fn(),
  requestAccess: vi.fn(),
  getNetwork: vi.fn(),
  loadAccount: vi.fn(),
}));

vi.mock("@stellar/freighter-api", () => ({
  isConnected: walletMocks.isConnected,
  requestAccess: walletMocks.requestAccess,
  getNetwork: walletMocks.getNetwork,
}));

vi.mock("@stellar/stellar-sdk", () => ({
  Horizon: {
    Server: vi.fn(() => ({ loadAccount: walletMocks.loadAccount })),
  },
  Networks: {
    TESTNET: "Test SDF Network ; September 2015",
  },
}));

const publicKey = "GABCDEFGHIJKLMNOPQRSTUVWXYZ234567ABCDEFGHIJKLMNOPQRSTUVWXYZ2345";

describe("WalletDashboard", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    walletMocks.isConnected.mockResolvedValue({ isConnected: true });
    walletMocks.requestAccess.mockResolvedValue({ address: publicKey });
    walletMocks.getNetwork.mockResolvedValue({
      network: "TESTNET",
      networkPassphrase: "Test SDF Network ; September 2015",
    });
    walletMocks.loadAccount.mockResolvedValue({
      balances: [{ asset_type: "native", balance: "42.0000000" }],
    });
  });

  it("shows an XLM balance and shortened public key after connecting", async () => {
    render(<WalletDashboard />);

    fireEvent.click(screen.getByRole("button", { name: "Connect Freighter" }));

    expect(await screen.findByText("42.0000000 XLM")).toBeInTheDocument();
    expect(screen.getByText(`${publicKey.slice(0, 5)}...${publicKey.slice(-5)}`)).toBeInTheDocument();
    expect(screen.getByText("Not available yet. Zentra does not submit transactions or distribute rewards.")).toBeInTheDocument();
  });

  it("explains when Freighter is not detected", async () => {
    walletMocks.isConnected.mockResolvedValue({ isConnected: false });
    render(<WalletDashboard />);

    fireEvent.click(screen.getByRole("button", { name: "Connect Freighter" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Freighter was not detected");
    expect(walletMocks.requestAccess).not.toHaveBeenCalled();
  });

  it("explains when wallet access is rejected", async () => {
    walletMocks.requestAccess.mockResolvedValue({
      address: "",
      error: { code: 4, message: "User declined access" },
    });
    render(<WalletDashboard />);

    fireEvent.click(screen.getByRole("button", { name: "Connect Freighter" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Wallet access was not granted");
    expect(walletMocks.loadAccount).not.toHaveBeenCalled();
  });

  it("refuses to read an account on a non-testnet network", async () => {
    walletMocks.getNetwork.mockResolvedValue({
      network: "PUBLIC",
      networkPassphrase: "Public Global Stellar Network ; September 2015",
    });
    render(<WalletDashboard />);

    fireEvent.click(screen.getByRole("button", { name: "Connect Freighter" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Wrong network");
    expect(walletMocks.loadAccount).not.toHaveBeenCalled();
  });

  it("links an unfunded testnet account to Friendbot", async () => {
    walletMocks.loadAccount.mockRejectedValue(
      Object.assign(new Error("Not Found"), { response: { status: 404 } }),
    );
    render(<WalletDashboard />);

    fireEvent.click(screen.getByRole("button", { name: "Connect Freighter" }));

    const friendbot = await screen.findByRole("link", { name: "Stellar Friendbot" });
    expect(friendbot).toHaveAttribute(
      "href",
      `https://friendbot.stellar.org/?addr=${encodeURIComponent(publicKey)}`,
    );
    expect(screen.getByRole("status")).toHaveTextContent(
      "This testnet account has not been funded.",
    );
  });

  it("shows a network error when Horizon cannot load the account", async () => {
    walletMocks.loadAccount.mockRejectedValue(new Error("Network unavailable"));
    render(<WalletDashboard />);

    fireEvent.click(screen.getByRole("button", { name: "Connect Freighter" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Could not read the XLM balance");
    expect(screen.getByText("Not available")).toBeInTheDocument();
  });

  it("clears the public key and balance on disconnect", async () => {
    render(<WalletDashboard />);

    fireEvent.click(screen.getByRole("button", { name: "Connect Freighter" }));
    await screen.findByText("42.0000000 XLM");
    fireEvent.click(screen.getByRole("button", { name: "Disconnect" }));

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Connect Freighter" })).toBeInTheDocument();
    });
    expect(screen.queryByText(`${publicKey.slice(0, 5)}...${publicKey.slice(-5)}`)).not.toBeInTheDocument();
    expect(screen.queryByText("42.0000000 XLM")).not.toBeInTheDocument();
  });
});
